// libraries
import * as yup from 'yup';

export const filterSchema = yup.object().shape({
  fullName: yup.string(),
  status: yup.string(),
  category: yup.array().of(yup.string()),
  dateRange: yup.object().shape({
    from: yup.string(),
    to: yup.string(),
  }),
});
