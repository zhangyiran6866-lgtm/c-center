import { getStsToken } from '@/api/jixiaoApi'
import OSS from 'ali-oss'

async function putObject(name: string, file: File) {
  try {
    const  data  = await getStsToken()
    const client = new OSS({
      // yourregion填写Bucket所在地域。以华东1（杭州）为例，Region填写为oss-cn-hangzhou。
      region: 'oss-cn-hangzhou',
      // 填写Bucket名称。
      bucket: 'zhuoxifood',
      // 从环境变量中获取访问凭证。运行本代码示例之前，请确保已设置环境变量OSS_ACCESS_KEY_ID和OSS_ACCESS_KEY_SECRET。
      // accessKeyId: process.env.OSS_ACCESS_KEY_ID,
      // accessKeySecret: process.env.OSS_ACCESS_KEY_SECRET,
      // 从STS服务获取的临时访问密钥（AccessKey ID和AccessKey Secret）。
      accessKeyId: data.accessKeyId, // 访问临时keyId
      accessKeySecret: data.accessKeySecret, // 访问临时secret
      // 从STS服务获取的安全令牌（SecurityToken）。
      stsToken: data.securityToken, // stsToken
    })
    const FILE = 'res'
    const result = await client.put(`${FILE}/${name}`, file)
    console.log('result ', result)
    return new Promise((resolve) => {
      resolve(result)
    })
  } catch (e) {
    // console.log(e)
  }
}

async function downloadFile(name: string) {
  try {
    const  data  = await getStsToken()
    const client = new OSS({
      // yourregion填写Bucket所在地域。以华东1（杭州）为例，Region填写为oss-cn-hangzhou。
      region: 'oss-cn-hangzhou',
      // 填写Bucket名称。
      bucket: 'zhuoxifood',
      // 从环境变量中获取访问凭证。运行本代码示例之前，请确保已设置环境变量OSS_ACCESS_KEY_ID和OSS_ACCESS_KEY_SECRET。
      // accessKeyId: process.env.OSS_ACCESS_KEY_ID,
      // accessKeySecret: process.env.OSS_ACCESS_KEY_SECRET,
      // 从STS服务获取的临时访问密钥（AccessKey ID和AccessKey Secret）。
      accessKeyId: data.accessKeyId, // 访问临时keyId
      accessKeySecret: data.accessKeySecret, // 访问临时secret
      // 从STS服务获取的安全令牌（SecurityToken）。
      stsToken: data.securityToken, // stsToken
    })
    const url = await client.signatureUrl(`${name}`)
    // console.log('url dwd ', url)
    window.open(url)
  } catch (e) {
    // console.log(e)
  }
}

async function getPrevieUrl(href: string) {
  try {
    const  data  = await getStsToken()
    const client = new OSS({
      // yourregion填写Bucket所在地域。以华东1（杭州）为例，Region填写为oss-cn-hangzhou。
      region: 'oss-cn-hangzhou',
      // 填写Bucket名称。
      bucket: 'zhuoxifood',
      // 从环境变量中获取访问凭证。运行本代码示例之前，请确保已设置环境变量OSS_ACCESS_KEY_ID和OSS_ACCESS_KEY_SECRET。
      // accessKeyId: process.env.OSS_ACCESS_KEY_ID,
      // accessKeySecret: process.env.OSS_ACCESS_KEY_SECRET,
      // 从STS服务获取的临时访问密钥（AccessKey ID和AccessKey Secret）。
      accessKeyId: data.accessKeyId, // 访问临时keyId
      accessKeySecret: data.accessKeySecret, // 访问临时secret
      // 从STS服务获取的安全令牌（SecurityToken）。
      stsToken: data.securityToken, // stsToken
    })
    // debugger

    const title = decodeURIComponent(href.split('aliyuncs.com')[1])
    const url = await client.signatureUrl(`${title}`)
    // console.log('url-dwd ', title, url)
    return url || ''
  } catch (e) {
    // console.log(e)
  }
}

async function downloadUrl(name: string) {
  try {
    const data  = await getStsToken()
    const client = new OSS({
      // yourregion填写Bucket所在地域。以华东1（杭州）为例，Region填写为oss-cn-hangzhou。
      region: 'oss-cn-hangzhou',
      // 填写Bucket名称。
      bucket: 'zhuoxifood',
      // 从环境变量中获取访问凭证。运行本代码示例之前，请确保已设置环境变量OSS_ACCESS_KEY_ID和OSS_ACCESS_KEY_SECRET。
      // accessKeyId: process.env.OSS_ACCESS_KEY_ID,
      // accessKeySecret: process.env.OSS_ACCESS_KEY_SECRET,
      // 从STS服务获取的临时访问密钥（AccessKey ID和AccessKey Secret）。
      accessKeyId: data.accessKeyId, // 访问临时keyId
      accessKeySecret: data.accessKeySecret, // 访问临时secret
      // 从STS服务获取的安全令牌（SecurityToken）。
      stsToken: data.securityToken, // stsToken
    })
    const url = await client.signatureUrl(`${name}`)
    // console.log('url dwd ', url)
    return url
  } catch (e) {
    // console.log(e)
  }
}

export { downloadFile, downloadUrl, getPrevieUrl, putObject }
