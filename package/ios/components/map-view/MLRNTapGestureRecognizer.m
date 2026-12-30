#import "MLRNTapGestureRecognizer.h"

#import <UIKit/UIGestureRecognizerSubclass.h>

@implementation MLRNTapGestureRecognizer

- (void)touchesEnded:(NSSet<UITouch *> *)touches withEvent:(UIEvent *)event {
  [super touchesEnded:touches withEvent:event];

  UITouch *touch = touches.anyObject;
  if (self.onTapUp != nil && touch != nil && self.state != UIGestureRecognizerStateFailed &&
      self.state != UIGestureRecognizerStateCancelled) {
    self.onTapUp(touch);
  }
}

- (void)reset {
  [super reset];

  if (self.onReset != nil) {
    self.onReset();
  }
}

@end
