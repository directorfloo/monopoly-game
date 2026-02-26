export const MONTHLY_SALARY = 400_000;
export const MONTHS_PER_ROUND = 6;
export const SALARY_PER_ROUND = MONTHLY_SALARY * MONTHS_PER_ROUND; // 2_400_000
export const SURVIVAL_COSTS = 700_000;
export const INITIAL_LOAN = 1_500_000;
export const LOAN_INTEREST_RATE = 0.1;
export const INITIAL_CREDIT_SCORE = 500;
export const TOTAL_ROUNDS = 4;

export const RENT_OPTIONS = [
  {
    id: 'parents',
    label: 'Stay with Parents',
    cost: 150_000,
    inflationType: 'dice',
    inflationRate: 0.02,
    description: '₦150k + 2% inflation per dice roll',
    color: '#22c55e',
  },
  {
    id: 'shared',
    label: 'Shared Apartment',
    cost: 300_000,
    inflationType: 'fixed',
    inflationRate: 0.2,
    description: '₦300k @ 20% fixed increase',
    color: '#3b82f6',
  },
  {
    id: 'single',
    label: 'Single Apartment',
    cost: 900_000,
    inflationType: 'fixed',
    inflationRate: 0.15,
    description: '₦900k @ 15% fixed increase',
    color: '#f59e0b',
  },
  {
    id: 'luxury',
    label: 'Luxury Apartment',
    cost: 1_500_000,
    inflationType: 'fixed',
    inflationRate: 0.05,
    description: '₦1.5M @ 5% fixed increase',
    color: '#8b5cf6',
  },
];

export const DICE_EVENTS = {
  1: { label: 'Job Loss',           icon: '💼', effect: 'job_loss',    type: 'bad',    amount: 0,          description: 'Miss your next salary round!' },
  2: { label: 'Medical Emergency',  icon: '🏥', effect: 'deduct',      type: 'bad',    amount: -400_000,   description: 'Pay ₦400k for medical bills' },
  3: { label: 'Family Emergency',   icon: '🏠', effect: 'deduct',      type: 'bad',    amount: -300_000,   description: 'Support your family with ₦300k' },
  4: { label: 'Family Support',     icon: '🤝', effect: 'add',         type: 'good',   amount: 200_000,    description: 'Family sends you ₦200k!' },
  5: { label: 'Smart Investment',   icon: '📈', effect: 'invest_good', type: 'invest', amount: -500_000,   returnAmount: 900_000,  description: 'Invest ₦500k → Receive ₦900k next round' },
  6: { label: 'Risky Investment',   icon: '📉', effect: 'invest_bad',  type: 'invest', amount: -600_000,   returnAmount: 340_000,  description: 'Invest ₦600k → Get ₦340k per remaining round' },
};