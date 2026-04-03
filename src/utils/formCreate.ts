import { parseFile } from './index'
/**
 * 针对 https://github.com/xaboy/form-create-designer 封装的工具类
 */

// 编码表单 Conf
export const encodeConf = (designerRef: object) => {
  // @ts-ignore
  console.log(formCreate.toJson(designerRef.value.getRule()), "-a-sdf-a-sdf-a-sdf-")
  return formCreate.toJson(designerRef.value.getOption())
}

// 编码表单 Fields
export const encodeFields = (designerRef: object) => {
  // @ts-ignore
  const rule = designerRef.value.getRule()
  const fields: string[] = []
  rule.forEach((item) => {
    fields.push(formCreate.toJson(item))
  })
  return fields
}

// 解码表单 Fields
export const decodeFields = (fields: string[]) => {
  const rule: object[] = []
  fields.forEach((item) => {
    rule.push(formCreate.parseJson(item))
  })
  return rule
}

// // 设置表单的 Conf 和 Fields，适用 FcDesigner 场景
export const setConfAndFieldsString = (designerRef: object, conf: string, fields: string) => {
  console.log(conf, fields)
  // @ts-ignore
  designerRef.value.setOption(JSON.parse(conf))
  // @ts-ignore
  designerRef.value.setRule(decodeFields(fields))
}

// 修改后的方法应该检查参数类型
export const setConfAndFields = (designer: object, conf: string, fields: string) => {
  // 处理 options
  const parsedOptions = typeof conf === 'string'
    ? JSON.parse(conf)
    : conf;

  // 处理 fields（如果是字符串才解析）
  const parsedFields = typeof fields === 'string'
    ? JSON.parse(fields)
    : Array.isArray(fields)
      ? fields
      : [fields]; // 如果不是数组，包装成数组

  designer.value.setOptions(parsedOptions);
  designer.value.setRule(parsedFields);
}

// 设置表单的 Conf 和 Fields，适用 form-create 场景
export const setConfAndFields2 = (
  detailPreview: object,
  conf: string,
  fields: string[],
  value?: object
) => {
  if (isRef(detailPreview)) {
    detailPreview = detailPreview.value
  }
  // @ts-ignore
  detailPreview.option = formCreate.parseJson(conf)
  // @ts-ignore
  detailPreview.rule = decodeFields(fields)
  if (value) {
    // @ts-ignore
    detailPreview.value = value
  }
}
