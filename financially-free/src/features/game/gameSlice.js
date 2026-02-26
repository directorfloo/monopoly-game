import { createSlice } from '@reduxjs/toolkit';
import {
  SALARY_PER_ROUND,
  SURVIVAL_COSTS,
  INITIAL_LOAN,
  INITIAL_CREDIT_SCORE,
  TOTAL_ROUNDS,
  DICE_EVENTS,
} from '../../utils/constants';
import { calcNetWorth } from '../../utils/calcNetWorth';
import { rollDice, calcRentForRound, applyLoanInterest } from '../../services/gameEngine';

const initialState = {
  phase: 'landing',       // landing | playing | results
  round: 1,
  cash: SALARY_PER_ROUND,
  loanBalance: INITIAL_LOAN,
  creditScore: INITIAL_CREDIT_SCORE,
  rentChoice: null,
  loanPayment: 0,
  diceResult: null,
  diceEvent: null,
  skipSalaryNextRound: false,
  pendingInvestmentReturn: 0,
  pendingInvestmentRounds: 0,
  history: [],
  log: [],
  step: 'rent',           // rent | loan | dice | networth
};

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    startGame: () => ({ ...initialState, phase: 'playing', step: 'rent' }),

    chooseRent: (state, action) => {
      state.rentChoice = action.payload;
    },

    confirmRent: (state) => {
      const rentCost = calcRentForRound(state.rentChoice, state.round - 1);
      state.cash -= rentCost + SURVIVAL_COSTS;
      state.step = 'loan';
      state.log.push(
        `Round ${state.round}: ${state.rentChoice.label} rent ₦${rentCost.toLocaleString()} + Survival ₦700k deducted`
      );
    },

    payLoan: (state, action) => {
      const payment = action.payload;
      state.cash -= payment;
      state.loanBalance = Math.max(0, state.loanBalance - payment);
      state.loanPayment = payment;
      state.creditScore += payment > 0 ? 10 : -20;
      state.step = 'dice';
      state.log.push(
        `Round ${state.round}: Loan payment ₦${payment.toLocaleString()}, remaining ₦${state.loanBalance.toLocaleString()}`
      );
    },

    rollDiceAction: (state) => {
      const dice = rollDice();
      const event = DICE_EVENTS[dice];
      state.diceResult = dice;
      state.diceEvent = event;

      if (event.effect === 'job_loss') {
        state.skipSalaryNextRound = true;
        state.log.push(`Round ${state.round}: 💼 Job Loss! No salary next round.`);
      } else if (event.effect === 'deduct') {
        state.cash += event.amount;
        state.log.push(`Round ${state.round}: ${event.icon} ${event.label} — ₦${Math.abs(event.amount).toLocaleString()} deducted`);
      } else if (event.effect === 'add') {
        state.cash += event.amount;
        state.log.push(`Round ${state.round}: ${event.icon} ${event.label} — ₦${event.amount.toLocaleString()} received`);
      } else if (event.effect === 'invest_good') {
        state.cash += event.amount;
        state.pendingInvestmentReturn = event.returnAmount;
        state.pendingInvestmentRounds = 1;
        state.log.push(`Round ${state.round}: 📈 Invested ₦500k — ₦900k due next round`);
      } else if (event.effect === 'invest_bad') {
        state.cash += event.amount;
        state.pendingInvestmentReturn = event.returnAmount;
        state.pendingInvestmentRounds = TOTAL_ROUNDS - state.round;
        state.log.push(`Round ${state.round}: 📉 Invested ₦600k — ₦340k/round for remaining rounds`);
      }

      state.step = 'networth';
    },

    nextRound: (state) => {
      const snapshot = {
        round: state.round,
        cash: state.cash,
        loanBalance: state.loanBalance,
        netWorth: calcNetWorth(state.cash, state.loanBalance),
      };
      state.history.push(snapshot);

      if (state.round >= TOTAL_ROUNDS) {
        state.phase = 'results';
        return;
      }

      // Apply pending investment returns
      if (state.pendingInvestmentRounds > 0) {
        state.cash += state.pendingInvestmentReturn;
        state.pendingInvestmentRounds -= 1;
        state.log.push(`Round ${state.round + 1}: 💰 Investment return ₦${state.pendingInvestmentReturn.toLocaleString()} received`);
        if (state.pendingInvestmentRounds === 0) state.pendingInvestmentReturn = 0;
      }

      // New salary
      if (!state.skipSalaryNextRound) {
        state.cash += SALARY_PER_ROUND;
        state.log.push(`Round ${state.round + 1}: ₦${SALARY_PER_ROUND.toLocaleString()} salary received`);
      } else {
        state.log.push(`Round ${state.round + 1}: ⚠️ Salary skipped (job loss)`);
      }

      // Compound loan interest on remaining balance
      if (state.loanBalance > 0) {
        state.loanBalance = applyLoanInterest(state.loanBalance);
      }

      state.round += 1;
      state.skipSalaryNextRound = false;
      state.diceResult = null;
      state.diceEvent = null;
      state.loanPayment = 0;
      state.step = 'rent';
    },

    restart: () => ({ ...initialState }),
  },
});

export const {
  startGame,
  chooseRent,
  confirmRent,
  payLoan,
  rollDiceAction,
  nextRound,
  restart,
} = gameSlice.actions;

export default gameSlice.reducer;