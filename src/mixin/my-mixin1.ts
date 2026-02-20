import { MixedInCtor } from '@stencil/core';

export const MyMixin1 = <B extends MixedInCtor>(Base: B) => {
  class Test1 extends Base {
    test = "test";
    test2() {}
  }
  return Test1;
};
