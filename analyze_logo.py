from PIL import Image
import os

# 打开原图
original_path = r"E:\Youngly\LOGO\咏砺智控 LOGO 设计.png"

img = Image.open(original_path)
width, height = img.size

print(f"图片宽度: {width}")
print(f"图片高度: {height}")
print(f"图片格式: {img.format}")
print(f"图片模式: {img.mode}")

# 获取一些像素样本来看颜色
print("\n获取一些颜色样本:")
# 检查四个角
corners = [(0, 0), (width-1, 0), (0, height-1), (width-1, height-1)]
for i, (x, y) in enumerate(corners):
    pixel = img.getpixel((x, y))
    print(f"角落 {i+1}: {pixel}")

# 检查中心区域
center_x, center_y = width // 2, height // 2
center_pixel = img.getpixel((center_x, center_y))
print(f"中心像素: {center_pixel}")

# 大致估算文字区域位置
# 根据LOGO常见布局，品牌名称一般位于中心图形下方
# 中文名称在最下方
print("\n根据布局推测文字区域位置:")
print(f"中心图形区域估计: 大约从 (0, 0) 到 ({width}, {height//2})")
print(f"品牌英文名称估计: 大约在 ({width//4}, {height//2}) 到 ({width*3//4}, {height//2 + 80})")
print(f"中文名称估计: 大约在 ({width//6}, {height//2 + 100}) 到 ({width*5//6}, {height})")
