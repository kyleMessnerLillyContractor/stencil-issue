import { Component, Mixin, Prop, h } from '@stencil/core';
import { MyMixin2 } from '../../mixin/my-mixin2';

export type SomeType = "some" | "type";

@Component({
  tag: 'component-c',
  shadow: true,
})
export class ComponentC extends Mixin(MyMixin2) {
  @Prop() someType!: SomeType;

  render() {
    return <div />;
  }
}
