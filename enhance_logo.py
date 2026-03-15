
from PIL import Image, ImageFilter, ImageEnhance
import numpy as np

# 打开原始图片
input_path = r'E:\Youngly\LOGO\youngly-logo-clean.png'
output_path = r'E:\Youngly\LOGO\youngly-logo-clean-sharp.png'
target_size = (2048, 2048)

img = Image.open(input_path)
original_size = img.size
print(f"原始分辨率: {original_size}")

# 创建2048x2048透明背景画布
canvas = Image.new('RGBA', target_size, (0, 0, 0, 0))

# 计算居中位置
x = (target_size[0] - original_size[0]) // 2
y = (target_size[1] - original_size[1]) // 2

# 将原图粘贴到画布中央
canvas.paste(img, (x, y))

# 1. 提升锐度
sharpener = ImageEnhance.Sharpness(canvas)
# 适度增加锐度，保持自然
img_sharp = sharpener.enhance(1.8)

# 2. 进一步边缘增强
img_sharp = img_sharp.filter(ImageFilter.UnsharpMask(radius=1.5, percent=150, threshold=3))

# 3. 优化对比度，增强金属质感
contrast = ImageEnhance.Contrast(img_sharp)
img_contrasted = contrast.enhance(1.2)

# 4. 稍微提高饱和度，增强金色质感
color = ImageEnhance.Color(img_contrasted)
img_final = color.enhance(1.15)

# 5. 保持2048x2048分辨率保存
img_final.save(output_path, 'PNG')
print(f"增强完成，保存到: {output_path}")
print(f"输出分辨率: {img_final.size}")
print("LOGO已居中放置在2048x2048画布上，保持原有设计和构图不变")
