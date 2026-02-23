import { Component, h, Prop } from '@stencil/core';

export type SomeOtherType = "some" | "other" | "type";

@Component({
  tag: 'component-a',
  shadow: true,
})
export class ComponentA {
  @Prop() someOtherType!: SomeOtherType;

  render() {
    return <div />;
  }
}
