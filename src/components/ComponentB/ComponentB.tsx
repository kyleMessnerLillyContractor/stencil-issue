import { Component, Mixin, h } from '@stencil/core';
import { MyMixin1 } from '../../mixin/my-mixin1';

@Component({
  tag: 'component-b',
  shadow: true,
})
export class ComponentB extends Mixin(MyMixin1) {
  render() {
    return <div />;
  }
}
