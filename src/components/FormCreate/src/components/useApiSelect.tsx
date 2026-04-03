import request from '@/config/axios'
import { isEmpty } from '@/utils/is'
import { ApiSelectProps } from '@/components/FormCreate/src/type'
import { jsonParse } from '@/utils'
import { defineComponent, ref, onMounted, useAttrs } from 'vue'

export const useApiSelect = (option: ApiSelectProps) => {
  return defineComponent({
    name: option.name,
    props: {
      labelField: {
        type: String,
        default: () => option.labelField ?? 'label'
      },
      valueField: {
        type: String,
        default: () => option.valueField ?? 'value'
      },
      url: {
        type: String,
        default: () => option.url ?? ''
      },
      method: {
        type: String,
        default: 'GET'
      },
      parseFunc: {
        type: String,
        default: ''
      },
      data: {
        type: String,
        default: ''
      },
      selectType: {
        type: String,
        default: 'select'
      },
      multiple: {
        type: Boolean,
        default: false
      },
      remote: {
        type: Boolean,
        default: false
      },
      remoteField: {
        type: String,
        default: 'label'
      }
    },
    setup(props) {
      const attrs = useAttrs()
      const options = ref<any[]>([])
      const loading = ref(false)
      const queryParam = ref<any>()

      const getOptions = async () => {
        options.value = []
        if (isEmpty(props.url)) {
          return
        }
        switch (props.method) {
          case 'GET':
            let url: string = props.url
            if (props.remote) {
              url = `${url}?${props.remoteField}=${queryParam.value}`
            }
            parseOptions(await request.get({ url: url }))
            break
          case 'POST':
            const data: any = jsonParse(props.data)
            if (props.remote) {
              data[props.remoteField] = queryParam.value
            }
            parseOptions(await request.post({ url: props.url, data: data }))
            break
        }
      }

      function parseOptions(data: any) {
        if (!isEmpty(props.parseFunc)) {
          options.value = parseFunc()?.(data)
          return
        }
        if (Array.isArray(data)) {
          parseOptions0(data)
          return
        }
        data = data.list
        if (!!data && Array.isArray(data)) {
          parseOptions0(data)
          return
        }
        console.warn(
          `接口[${props.url}] 返回结果不是标准返回，建议采用自定义解析函数处理`
        )
      }

      function parseOptions0(data: any[]) {
        if (Array.isArray(data)) {
          options.value = data.map((item: any) => ({
            label: parseExpression(item, props.labelField),
            value: parseExpression(item, props.valueField)
          }))
          return
        }
        console.warn(`接口[${props.url}] 返回结果不是一个数组`)
      }

      function parseFunc() {
        let parse: any = null
        if (!!props.parseFunc) {
          parse = new Function(`return ${props.parseFunc}`)()
        }
        return parse
      }

      function parseExpression(data: any, template: string) {
        if (template.indexOf('${') === -1) {
          return data[template]
        }
        const pattern = /\$\{([^}]*)}/g
        return template.replace(pattern, (_, expr) => {
          const result = data[expr.trim()]
          if (!result) {
            console.warn(
              `接口选择器选项模版[${template}][${expr.trim()}] 解析值失败结果为[${result}]`
            )
          }
          return result
        })
      }

      const remoteMethod = async (query: any) => {
        if (!query) {
          return
        }
        loading.value = true
        try {
          queryParam.value = query
          await getOptions()
        } finally {
          loading.value = false
        }
      }

      onMounted(async () => {
        await getOptions()
      })

      const buildSelect = () => {
        if (props.multiple) {
          return (
            <el-select
              class="w-full"
              multiple
              v-loading={loading.value}
              {...attrs}
              filterable={props.remote}
              onRemote-method={remoteMethod}
            >
              {options.value.map((item, index) => (
                <el-option key={index} label={item.label} value={item.value} />
              ))}
            </el-select>
          )
        }
        return (
          <el-select
            class="w-full"
            v-loading={loading.value}
            {...attrs}
            filterable={props.remote}
            onRemote-method={remoteMethod}
          >
            {options.value.map((item, index) => (
              <el-option key={index} label={item.label} value={item.value} />
            ))}
          </el-select>
        )
      }

      const buildCheckbox = () => {
        if (isEmpty(options.value)) {
          options.value = [
            { label: '选项1', value: '选项1' },
            { label: '选项2', value: '选项2' }
          ]
        }
        return (
          <el-checkbox-group class="w-full" {...attrs}>
            {options.value.map((item, index) => (
              <el-checkbox key={index} label={item.label} value={item.value} />
            ))}
          </el-checkbox-group>
        )
      }

      const buildRadio = () => {
        if (isEmpty(options.value)) {
          options.value = [
            { label: '选项1', value: '选项1' },
            { label: '选项2', value: '选项2' }
          ]
        }
        return (
          <el-radio-group class="w-full" {...attrs}>
            {options.value.map((item, index) => (
              <el-radio key={index} label={item.label} value={item.value}>
                {item.label}
              </el-radio>
            ))}
          </el-radio-group>
        )
      }

      return () => (
        <>
          {props.selectType === 'select'
            ? buildSelect()
            : props.selectType === 'radio'
            ? buildRadio()
            : props.selectType === 'checkbox'
            ? buildCheckbox()
            : buildSelect()}
        </>
      )
    }
  })
}
