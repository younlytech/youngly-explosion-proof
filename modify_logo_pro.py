from PIL import Image, ImageDraw, ImageFont
import os

# 配置
original_path = r"E:\Youngly\LOGO\咏砺智控 LOGO 设计.png"
output_path_png = r"E:\Youngly\LOGO\youngly-logo-final.png"
output_path_svg = r"E:\Youngly\LOGO\youngly-logo-final.svg"

# 颜色配置（根据原图分析提取）
BG_COLOR = (0, 28, 75)  # 深蓝色背景
GOLD_COLOR = (255, 215, 0)  # 金色文字

# 打开原图
img = Image.open(original_path)
width, height = img.size
new_img = img.copy()
draw = ImageDraw.Draw(new_img)

print(f"处理图片: {width}x{height}")

# 估计原品牌文字区域（根据布局推测需要覆盖的区域）
# 原文字应该在中心图形下方，大约y: 1000-1150之间
text_y_start = 1000
text_y_end = 1150
text_x_start = 400
text_x_end = width - 400

# 用背景色覆盖原文字区域
# 先检查这个区域是否真的有文字（通过采样）
samples = [(text_x_start, text_y_start + 30), 
           (width//2, text_y_start + 30),
           (text_x_end, text_y_start + 30)]
print("覆盖区域采样像素:")
for x, y in samples:
    print(img.getpixel((x, y)))

# 用深蓝背景覆盖这个区域，擦除原有文字
draw.rectangle([(text_x_start, text_y_start), (text_x_end, text_y_end)], fill=BG_COLOR)

# 添加新文字 YOUNGLY
# 尝试加载字体，如果失败就使用默认字体
try:
    # 尝试使用合适大小的粗体字体
    font_size = 120
    # Windows系统字体
    font = ImageFont.truetype("arialbd.ttf", font_size)
    print(f"使用字体: arialbd.ttf, 大小: {font_size}")
except Exception as e:
    print(f"无法加载字体，使用默认字体: {e}")
    font = ImageFont.load_default(size=80)

# 计算文字位置居中
text = "YOUNGLY"
left, top, right, bottom = font.getbbox(text)
text_width = right - left
text_height = bottom - top
text_x = (width - text_width) // 2
text_y = text_y_start + (text_y_end - text_y_start - text_height) // 2

# 绘制金色文字
draw.text((text_x, text_y), text, fill=GOLD_COLOR, font=font)
print(f"已添加文字 '{text}' 位置: ({text_x}, {text_y})")

# 保存修改后的PNG
new_img.save(output_path_png, "PNG")
print(f"\n修改后的PNG已保存到: {output_path_png}")
print(f"文件大小: {os.path.getsize(output_path_png) / 1024 / 1024:.2f} MB")

# 创建SVG文件（对于位图PNG，只能嵌入）
svg_content = f"""<?xml version="1.0" encoding="UTF-8"?>
<svg width="{width}" height="{height}" xmlns="http://www.w3.org/2000/svg>
  <desc>YOUNGLY Logo - 福建咏砺智控科技有限公司</desc>
  <rect width="{width}" height="{height}" fill="#001C4B"/>
  <image href="youngly-logo-final.png" x="0" y="0" width="{width}" height="{height}"/>
</svg>
"""

# 由于PNG是位图格式，无法直接转换为真正的矢量SVG
# 我们创建一个包含PNG引用的SVG文件
with open(output_path_svg, 'w', encoding='utf-8') as f:
    f.write(svg_content)

print(f"\nSVG文件已保存到: {output_path_svg}")
print("注意：由于原图是PNG位图格式，此SVG文件仅包含PNG图片引用。")
print("如需真正的矢量SVG文件，请使用Adobe Illustrator或Inkscape等工具进行矢量化处理。")
