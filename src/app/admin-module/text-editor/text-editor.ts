import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
  ViewChild,
  AfterViewInit,
  OnChanges,
  SimpleChanges
} from '@angular/core';

@Component({
  selector: 'app-text-editor',
  standalone: false,
  templateUrl: './text-editor.html',
  styleUrl: './text-editor.css',
})
export class TextEditor implements AfterViewInit, OnChanges {

  @ViewChild('editor') editor!: ElementRef<HTMLDivElement>;

  @Input() value: string = '';
  @Output() valueChange = new EventEmitter<string>();

  showColor = false;
  showHighlight = false;
  showEmoji = false;
  showLink = false;

  linkUrl = '';

  currentColor = '#000000';
  currentHighlight = '#ffff00';

  private savedRange: Range | null = null;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['value'] && !changes['value'].firstChange) {

      const newVal = changes['value'].currentValue || '';
      const current = this.editor?.nativeElement.innerHTML || '';

      if (newVal !== current) {
        this.editor.nativeElement.innerHTML = newVal;
      }
    }
  }
  ngAfterViewInit() {
    if (this.value) {
      this.editor.nativeElement.innerHTML = this.value;
    }
  }

  private emit() {
    const html = this.editor.nativeElement.innerHTML;
    if (html !== this.value) {
      this.valueChange.emit(html);
    }
  }

  exec(cmd: string, val: any = null) {
    this.editor.nativeElement.focus();
    document.execCommand(cmd, false, val);
    this.emit();
  }

  onHeadingChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    if (value) {
      this.setHeading(+value);
    }
  }

  onFontSizeChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.setFontSize(value);
  }

  setHeading(level: number) {
    this.exec('formatBlock', 'h' + level);
  }

  setFontSize(size: string) {
    this.exec('fontSize', size);
  }

  setAlign(type: string) {
    this.exec(type);
  }

  applyLink() {
    if (!this.linkUrl.trim()) return;

    this.editor.nativeElement.focus();
    this.restoreSelection();

    if (this.isValidUrl(this.linkUrl)) {
      let url = this.linkUrl.trim();

      if (!/^https?:\/\//i.test(url)) {
        url = 'https://' + url;
      }

      document.execCommand('createLink', false, url);

      // 👇 add target="_blank"
      setTimeout(() => this.addTargetBlank());
    } else {
      document.execCommand('insertText', false, this.linkUrl);
    }

    this.linkUrl = '';
    this.showLink = false;
    this.emit();
  }

  insertEmoji(e: string) {
    this.exec('insertText', e);
    this.showEmoji = false;
  }

  applyColor(e: Event) {
    const color = (e.target as HTMLInputElement).value;
    this.currentColor = color;
    this.editor.nativeElement.focus();

    document.execCommand('styleWithCSS', false, 'true');
    document.execCommand('foreColor', false, color);
    this.emit();
  }

  applyHighlight(e: Event) {
    const color = (e.target as HTMLInputElement).value;
    this.currentHighlight = color;
    this.editor.nativeElement.focus();

    document.execCommand('styleWithCSS', false, 'true');
    document.execCommand('hiliteColor', false, color);
    this.emit();
  }

  onInput() {
    this.emit();
  }

  openLink() {
    this.saveSelection();
    this.showLink = true;
  }

  saveSelection() {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      this.savedRange = sel.getRangeAt(0);
    }
  }

  restoreSelection() {
    if (this.savedRange) {
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(this.savedRange);
    }
  }

  isValidUrl(url: string): boolean {
    const pattern = /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/[^\s]*)?$/i;
    return pattern.test(url.trim());
  }

  private addTargetBlank() {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;

    let node = sel.anchorNode as HTMLElement;

    if (node.nodeType === 3) {
      node = node.parentElement as HTMLElement;
    }

    if (node && node.tagName === 'A') {
      node.setAttribute('target', '_blank');
      node.setAttribute('rel', 'noopener noreferrer');
    }
  }

  @HostListener('document:click', ['$event'])
  closeAll(e: MouseEvent) {
    if (!(e.target as HTMLElement).closest('.tool-box, .popup-box')) {
      this.showColor = this.showHighlight = this.showEmoji = this.showLink = false;
    }
  }
}
