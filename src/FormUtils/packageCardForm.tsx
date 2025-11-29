// These will be replaced by data from the DB
export const packageSizePresets: any[] = [
  {
    packageName: 'Default Box',
    dimensions: {
      length: '12.5',
      width: '12',
      height: '8.5',
      units: 'in'
    }
  },
  {
    packageName: 'Small Box',
    dimensions: {
      length: '12.5',
      width: '12',
      height: '8.5',
      units: 'in'
    }
  },
  {
    packageName: 'Medium Box - 1',
    dimensions: {
      length: '12.5',
      width: '12',
      height: '8.5',
      units: 'in'
    }
  },
  {
    packageName: 'Medium Box - 2',
    dimensions: {
      length: '12.5',
      width: '12',
      height: '8.5',
      units: 'in'
    }
  },
  {
    packageName: 'Large Box',
    dimensions: {
      length: '12.5',
      width: '12',
      height: '8.5',
      units: 'in'
    }
  },
  {
    packageName: 'XL Box',
    dimensions: {
      length: '12.5',
      width: '12',
      height: '8.5',
      units: 'in'
    }
  },
  {
    packageName: 'XXL Box',
    dimensions: {
      length: '12.5',
      width: '12',
      height: '8.5',
      units: 'in'
    }
  }
];

export type PackageTypes = 'Box' | 'Envelope' | 'Polybag' | 'Custom';
export type WeightUnitTypes = 'lbs/oz' | 'kg';
export type SizeUnitTypes = 'in' | 'cm';
type PackageWeight = {
  lbs: string;
  oz: string;
  kg: string;
};

export type PackageCardFieldsType = {
  number: string;
  packageName: string;
  weightUnit: WeightUnitTypes;
  weightValues: PackageWeight;
};

export const PackageCardFields: PackageCardFieldsType = {
  number: '',
  packageName: '',
  weightUnit: 'lbs/oz',
  weightValues: {
    lbs: '',
    oz: '',
    kg: ''
  }
};
