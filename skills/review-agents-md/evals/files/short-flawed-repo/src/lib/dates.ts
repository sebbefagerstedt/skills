import { format, addDays } from 'date-fns';
export const formatOrderDate = (d: Date) => format(d, 'yyyy-MM-dd');
export const dueDate = (d: Date) => addDays(d, 14);
