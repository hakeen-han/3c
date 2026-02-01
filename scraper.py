#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
网站爬虫脚本 - 用于获取 jinhysz.com 的内容作为参考
"""
import urllib.request
import urllib.parse
import time
import os
from html.parser import HTMLParser

class WebsiteScraper:
    def __init__(self, url):
        self.url = url
        self.content = None
        
    def fetch(self):
        """获取网页内容"""
        try:
            headers = {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
            req = urllib.request.Request(self.url, headers=headers)
            with urllib.request.urlopen(req, timeout=15) as response:
                self.content = response.read().decode('utf-8', errors='ignore')
            return True
        except Exception as e:
            print(f"获取失败: {e}")
            return False
    
    def save(self, filename='scraped_content.html'):
        """保存内容到文件"""
        if self.content:
            with open(filename, 'w', encoding='utf-8') as f:
                f.write(self.content)
            print(f"内容已保存到 {filename}")
            return True
        return False
    
    def extract_structure(self):
        """提取网站结构信息"""
        if not self.content:
            return None
            
        structure = {
            'title': '',
            'meta': [],
            'links': [],
            'images': [],
            'scripts': [],
            'stylesheets': []
        }
        
        # 简单的HTML解析
        import re
        
        # 提取title
        title_match = re.search(r'<title[^>]*>(.*?)</title>', self.content, re.IGNORECASE | re.DOTALL)
        if title_match:
            structure['title'] = title_match.group(1).strip()
        
        # 提取meta标签
        meta_matches = re.findall(r'<meta[^>]+>', self.content, re.IGNORECASE)
        structure['meta'] = meta_matches[:10]  # 只取前10个
        
        # 提取链接
        link_matches = re.findall(r'<a[^>]+href=["\']([^"\']+)["\']', self.content, re.IGNORECASE)
        structure['links'] = list(set(link_matches))[:20]  # 去重并只取前20个
        
        # 提取图片
        img_matches = re.findall(r'<img[^>]+src=["\']([^"\']+)["\']', self.content, re.IGNORECASE)
        structure['images'] = list(set(img_matches))[:20]
        
        # 提取脚本
        script_matches = re.findall(r'<script[^>]+src=["\']([^"\']+)["\']', self.content, re.IGNORECASE)
        structure['scripts'] = list(set(script_matches))
        
        # 提取样式表
        css_matches = re.findall(r'<link[^>]+href=["\']([^"\']+\.css[^"\']*)["\']', self.content, re.IGNORECASE)
        structure['stylesheets'] = list(set(css_matches))
        
        return structure

if __name__ == '__main__':
    url = 'https://www.jinhysz.com'
    scraper = WebsiteScraper(url)
    
    print(f"正在获取 {url} 的内容...")
    if scraper.fetch():
        scraper.save('scraped_content.html')
        structure = scraper.extract_structure()
        
        print("\n=== 网站结构信息 ===")
        print(f"标题: {structure['title']}")
        print(f"\nMeta标签数量: {len(structure['meta'])}")
        print(f"链接数量: {len(structure['links'])}")
        print(f"图片数量: {len(structure['images'])}")
        print(f"脚本数量: {len(structure['scripts'])}")
        print(f"样式表数量: {len(structure['stylesheets'])}")
        
        # 保存结构信息
        import json
        with open('website_structure.json', 'w', encoding='utf-8') as f:
            json.dump(structure, f, ensure_ascii=False, indent=2)
        print("\n结构信息已保存到 website_structure.json")
    else:
        print("无法获取网站内容，将创建基础3C网站模板")


