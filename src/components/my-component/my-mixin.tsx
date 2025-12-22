import { Event, EventEmitter, MixedInCtor } from '@stencil/core';

export const MyMixin = <B extends MixedInCtor>(Base: B) => {
  class Test extends Base {
    @Event() test!: EventEmitter;

    protected emitTest = (): void => {
      this.test.emit();
    }
  }
  return Test;
};
