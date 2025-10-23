import {
  Directive,
  ElementRef,
  Input,
  Renderer2,
  SimpleChange,
  SimpleChanges,
} from '@angular/core';

@Directive({
  selector: '[appClass]',
})
export class AppClassDirective {
  @Input() appClass: { [key: string]: boolean } = {};
  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(changes: SimpleChanges) {
    if (changes['appClass']) {
      const current = changes['appClass'].currentValue;
      this.updateClass(current);
    }
  }

  updateClass(classes: { [key: string]: boolean }) {
    for (const className in classes) {
      if (classes[className]) {
        this.renderer.addClass(this.el.nativeElement, className);
      } else {
        this.renderer.removeClass(this.el.nativeElement, className);
      }
    }
  }
}
