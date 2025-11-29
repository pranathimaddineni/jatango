import { LengthUnit } from '../api';

export const customPackageForm = {
  height: {
    value: '',
    error: '',
    required: true,
    regex: null,
    errorMessage: ''
  },
  length: {
    value: '',
    error: '',
    required: false,
    regex: null,
    errorMessage: ''
  },
  lengthUnit: {
    value: LengthUnit.INCHES,
    error: '',
    required: true,
    regex: null,
    errorMessage: ''
  },
  width: {
    value: '',
    error: '',
    required: true,
    regex: null,
    errorMessage: ''
  },
  name: {
    value: '',
    error: '',
    required: true,
    regex: null,
    errorMessage: ''
  }
};
