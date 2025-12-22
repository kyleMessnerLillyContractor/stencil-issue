import { Component, Mixin } from '@stencil/core';
import { MyMixin } from './my-mixin';

@Component({
  tag: 'my-component',
  shadow: true,
})
export class MyComponent extends Mixin(MyMixin) {
  componentDidLoad() {
    console.log(this.propA);
  }
}
