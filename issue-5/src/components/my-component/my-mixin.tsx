import { MixedInCtor } from '@stencil/core';

export type ReturnedMixin<B extends MixedInCtor> = B & 
    (new (...args: any[]) => object);

export const MyMixin = <B extends MixedInCtor>(Base: B) => {
  class MyMixin extends Base {
    constructor(...args: any[]) {
      super(...args);
      const existingComponentWillLoad = this.componentWillLoad;
      const existingConnectedCallback = this.connectedCallback;
      const existingDisconnectedCallback = this.disconnectedCallback;

      this.componentWillLoad = () => {
        console.log('mixin componentWillLoad');
        existingComponentWillLoad.call(this);
      };
      this.connectedCallback = () => {
        console.log('mixin connectedCallback');
        existingConnectedCallback.call(this);
      };
      this.disconnectedCallback = () => {
        console.log('mixin disconnectedCallback');
        existingDisconnectedCallback.call(this);
      };
    }

    componentWillLoad(): void {
    }

    connectedCallback(): void {
    }

    disconnectedCallback(): void {
    }
  }
  return MyMixin;
};
