#import <UIKit/UIKit.h>

/// Recognizes a tap exactly like UITapGestureRecognizer and also tells how the tap develops while the
/// recognizer still waits for others to fail, such as the one for a double tap.
@interface MLRNTapGestureRecognizer : UITapGestureRecognizer

/// Called when the finger of a tap goes up. Not called for touches that have already failed as a tap.
@property (nonatomic, copy, nullable) void (^onTapUp)(UITouch *_Nonnull touch);

/// Called when the recognizer is done with its touches, whether or not it recognized a tap.
@property (nonatomic, copy, nullable) void (^onReset)(void);

@end
