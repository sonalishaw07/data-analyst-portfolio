# extract_frames.py
# Cuts public/character.mp4 into 64 small WebP pictures (+ center.webp)
# and removes the little Google sparkle watermark from every picture.
#
# Run from the project folder (the one that contains "public"):
#     python extract_frames.py

import os
import cv2
import numpy as np

VIDEO = os.path.join("public", "character.mp4")
OUT_DIR = os.path.join("public", "frames")
NUM_FRAMES = 64          # how many pictures around the full circle
CENTER_FRAME = 188       # frame where she looks straight at the camera

# Angles on screen: UP = -90, RIGHT = 0, DOWN = 90, LEFT = 180.
# Each pair is (angle, video frame number where she looks that way).
# The last pair is UP again (270 degrees) so the circle closes.
ANCHORS = [
    (-90, 30),    # UP
    (-45, 48),    # UP-RIGHT
    (0, 76),      # RIGHT
    (45, 100),    # DOWN-RIGHT
    (90, 120),    # DOWN
    (135, 136),   # DOWN-LEFT
    (180, 150),   # LEFT
    (225, 168),   # UP-LEFT
    (270, 222),   # UP again (222 - 192 = frame 30)
]

# Watermark box (x1, y1, x2, y2) in the 1280x720 video
WM = (1115, 555, 1205, 645)


def read_all_frames(path):
    cap = cv2.VideoCapture(path)
    frames = []
    while True:
        ok, frame = cap.read()
        if not ok:
            break
        frames.append(frame)
    cap.release()
    return frames


def remove_watermark(frame):
    h, w = frame.shape[:2]
    sx, sy = w / 1280, h / 720          # works even if the video size differs
    x1, y1, x2, y2 = int(WM[0]*sx), int(WM[1]*sy), int(WM[2]*sx), int(WM[3]*sy)
    mask = np.zeros((h, w), np.uint8)
    mask[y1:y2, x1:x2] = 255
    return cv2.inpaint(frame, mask, 5, cv2.INPAINT_TELEA)


def frame_for_angle(angle, total):
    angles = [a for a, _ in ANCHORS]
    nums = [n for _, n in ANCHORS]
    n = float(np.interp(angle, angles, nums))
    return int(round(n)) % total


def save(frame, name):
    path = os.path.join(OUT_DIR, name)
    cv2.imwrite(path, frame, [cv2.IMWRITE_WEBP_QUALITY, 88])


def main():
    if not os.path.exists(VIDEO):
        print("Cannot find", VIDEO, "- put character.mp4 inside the public folder.")
        return
    os.makedirs(OUT_DIR, exist_ok=True)

    frames = read_all_frames(VIDEO)
    total = len(frames)
    print("Video has", total, "frames")

    for i in range(NUM_FRAMES):
        angle = -90 + i * (360 / NUM_FRAMES)       # -90 = UP, going clockwise
        src = frame_for_angle(angle, total)
        save(remove_watermark(frames[src]), "frame_%02d.webp" % i)

    save(remove_watermark(frames[CENTER_FRAME]), "center.webp")
    print("Done! Saved", NUM_FRAMES, "frames + center.webp in", OUT_DIR)


main()