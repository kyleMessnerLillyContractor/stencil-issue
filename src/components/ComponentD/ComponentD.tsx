import { Component, Mixin, h } from '@stencil/core';
import { MyMixin3 } from '../../mixin/my-mixin3';

@Component({
  tag: 'component-d',
  shadow: true,
})
export class ComponentC extends Mixin(MyMixin3) {
  render() {
    return <div />;
  }
}
