
from PIL import Image
import numpy as np

# 打开原图
input_path = r"E:\Youngly\LOGO\咏砺智控 LOGO 设计.png"
output_path = r"E:\Youngly\LOGO\youngly-logo-clean.png"

img = Image.open(input_path)
img_array = np.array(img)

# 白色水印阈值：检测接近白色的像素
white_threshold = 240

# 对于接近白色的像素，尝试使用周围的颜色进行修复
# 这里水印是白色，如果背景不是纯黑，直接处理
height, width = img_array.shape[:2]

# 创建一个掩模标记接近白色的像素
white_mask = (img_array[:, :, 0] > white_threshold) & \
             (img_array[:, :, 1] > white_threshold) & \
             (img_array[:, :, 2] > white_threshold)

# 在这个案例中，白色水印位于LOGO上方区域，我们直接将白色像素替换为
# 邻近非白色像素，对于大面积纯色背景效果较好
kernel_size = 5

for i in range(1, height-1):
    for j in range(1, width-1):
        if white_mask[i, j]:
            # 收集周围非白色像素
            neighbors = []
            for di in range(-kernel_size//2, kernel_size//2 + 1):
                for dj in range(-kernel_size//2, kernel_size//2 + 1):
                    ni, nj = i + di, j + dj
                    if 0 <= ni < height and 0 <= nj < width and not white_mask[ni, nj]:
                        neighbors.append(img_array[ni, nj])
            if neighbors:
                # 使用中位数替换白色像素
                img_array[i, j] = np.median(neighbors, axis=0).astype(np.uint8)

# 保存结果
result_img = Image.fromarray(img_array)
result_img.save(output_path)
print(f"处理完成，已保存到: {output_path}")
print(f"原始分辨率: {img.size}")
print(f"输出分辨率: {result_img.size}")
