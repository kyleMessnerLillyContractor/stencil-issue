import { MixedInCtor } from '@stencil/core';

export const MyMixin = <B extends MixedInCtor>(Base: B) => {
    class Test extends Base { 
        test() {
            console.log('test');
        }
    };

  return Test;
};
