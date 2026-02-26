import { calcNetWorth } from '../../utils/calcNetWorth';

export const selectPhase        = (s) => s.game.phase;
export const selectRound        = (s) => s.game.round;
export const selectCash         = (s) => s.game.cash;
export const selectLoanBalance  = (s) => s.game.loanBalance;
export const selectCreditScore  = (s) => s.game.creditScore;
export const selectRentChoice   = (s) => s.game.rentChoice;
export const selectDiceResult   = (s) => s.game.diceResult;
export const selectDiceEvent    = (s) => s.game.diceEvent;
export const selectStep         = (s) => s.game.step;
export const selectHistory      = (s) => s.game.history;
export const selectLog          = (s) => s.game.log;
export const selectSkipSalary   = (s) => s.game.skipSalaryNextRound;

export const selectNetWorth = (s) =>
  calcNetWorth(s.game.cash, s.game.loanBalance);