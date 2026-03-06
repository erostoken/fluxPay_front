import request from './request';

/**
 * RSA 加密工具类，使用浏览器原生的 SubtleCrypto API
 * 算法：RSA-OAEP 配合 SHA-256
 */

export class CryptoUtils {
  private static publicKey: CryptoKey | null = null;
  private static isInitializing = false;

  /**
   * 确保公钥已加载并初始化
   */
  static async ensureInitialized(): Promise<void> {
    if (this.publicKey) return;
    
    // 防止并发初始化
    if (this.isInitializing) {
      while (this.isInitializing) {
        await new Promise(r => setTimeout(r, 50));
      }
      return;
    }

    this.isInitializing = true;
    try {
      // 从后端获取公钥
      const res: any = await request.get('/admin/crypto/public-key');
      // 根据后端返回结构获取公钥字符串，通常在 data.publicKey 或直接 res.publicKey
      const publicKeyStr = res.publicKey || (res.data && res.data.publicKey) || res;
      
      if (typeof publicKeyStr !== 'string') {
        throw new Error('返回的公钥格式不正确');
      }
      
      await this.importPublicKey(publicKeyStr);
    } catch (error) {
      console.error('初始化加密工具失败:', error);
      throw error;
    } finally {
      this.isInitializing = false;
    }
  }

  /**
   * 从 Base64 字符串导入公钥
   * @param base64Key Base64 编码的公钥 (SPKI 格式)
   */
  static async importPublicKey(base64Key: string): Promise<CryptoKey> {
    if (this.publicKey) return this.publicKey;

    // 清理 PEM 格式的头部和尾部
    const cleanKey = base64Key
      .replace(/-----BEGIN PUBLIC KEY-----/g, '')
      .replace(/-----END PUBLIC KEY-----/g, '')
      .replace(/\s/g, '');

    const binaryKey = Uint8Array.from(atob(cleanKey), (c) => c.charCodeAt(0));

    this.publicKey = await window.crypto.subtle.importKey(
      'spki',
      binaryKey,
      {
        name: 'RSA-OAEP',
        hash: 'SHA-256',
      },
      true,
      ['encrypt']
    );

    return this.publicKey;
  }

  /**
   * 使用 RSA-OAEP 对明文进行加密
   * @param plaintext 待加密的字符串
   */
  static async encrypt(plaintext: string): Promise<string> {
    if (!this.publicKey) {
      await this.ensureInitialized();
    }
    if (!this.publicKey) throw new Error('公钥未加载');

    const encoder = new TextEncoder();
    const data = encoder.encode(plaintext);

    // 执行加密
    const encryptedBuffer = await window.crypto.subtle.encrypt(
      {
        name: 'RSA-OAEP',
        // 确保这里没有额外的 label 或其他非标准参数
      },
      this.publicKey,
      data
    );

    // ArrayBuffer 转 Base64
    const bytes = new Uint8Array(encryptedBuffer);
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }

  /**
   * 批量加密对象中的敏感字段
   * @param obj 待处理的数据对象
   * @param fields 需要加密的字段名数组
   */
  static async encryptFields(obj: any, fields: string[]): Promise<any> {
    const encryptedObj = { ...obj };
    for (const field of fields) {
      if (encryptedObj[field]) {
        encryptedObj[field] = await this.encrypt(encryptedObj[field]);
      }
    }
    return encryptedObj;
  }
}
