import { MixedInCtor } from '@stencil/core';

export const MyMixin2 = <B extends MixedInCtor>(Base: B) => {
  class Test2 extends Base {
    protected test = 'test';
  }
  return Test2;
};
