import { MixedInCtor } from '@stencil/core';

export const MyMixin3 = <B extends MixedInCtor>(Base: B) => {
  class Test3 extends Base {
    private test = 'test';
    test2() { this.test; }
  }
  return Test3;
};
