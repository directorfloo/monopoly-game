import { LOAN_INTEREST_RATE } from '../utils/constants';

export const rollDice = () => Math.floor(Math.random() * 6) + 1;

export const calcRentForRound = (rentOption, round) => {
  if (!rentOption) return 0;
  const { cost, inflationType, inflationRate } = rentOption;
  if (inflationType === 'fixed') {
    return Math.round(cost * Math.pow(1 + inflationRate, round));
  }
  // dice-based: roll to decide if inflation applies
  const diceRoll = rollDice();
  const multiplier = diceRoll <= 3 ? 1 : 1 + inflationRate;
  return Math.round(cost * multiplier);
};

export const applyLoanInterest = (balance) =>
  Math.round(balance * (1 + LOAN_INTEREST_RATE));