# coding:utf-8
import hashlib
import base64
from Crypto.Cipher import DES,AES
from Crypto.Util.Padding import pad,unpad

class Common(object):

    def md5(self, pwd):
        md5 = hashlib.md5()
        md5.update(pwd.encode())
        return md5.hexdigest()

    def desEncode(self,pwd):
        cipher = DES.new(b'12345678', DES.MODE_CBC, b'\0\0\0\0\0\0\0\0')  # 注意：这里使用了一个全零的IV
        padded_data = pad(pwd.encode(), DES.block_size)
        encrypted_data = cipher.encrypt(padded_data)
        return base64.b64encode(encrypted_data).decode('utf-8')

    def desDecode(self,data_code):
        cipher = DES.new(b'12345678', DES.MODE_CBC, b'\0\0\0\0\0\0\0\0')  # 使用相同的IV
        encrypted_data = base64.b64decode(data_code)
        decrypted_data = cipher.decrypt(encrypted_data)
        # 去除填充并解码
        return unpad(decrypted_data, DES.block_size).decode('utf-8')


