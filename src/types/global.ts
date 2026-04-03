export interface AnyObject {
    [key: string]: unknown
  }
  
  export interface Options {
    value: unknown
    label: string
  }
  
  export interface NodeOptions extends Options {
    children?: NodeOptions[]
  }
  
  export interface GetParams {
    body: null
    type: string
    url: string
  }
  
  export interface PostData {
    body: string
    type: string
    url: string
  }
  
  export interface Pagination {
    current?: number
    pageNum: number
    pageSize: number
    total?: number
  }
  
  export type TimeRanger = [string, string]
  
  export interface GeneralChart {
    xAxis: string[]
    data: Array<{ name: string; value: number[] }>
  }
  export interface TreeNode {
    name: string
    departmentId: string
  }
  
  export interface CheckRecord {
    name: string
    id: number
    departmentName: string
    describe: string
  }
  
  export interface TemplateParams {
    departmentId: string
    name: string
    describe: string
  }
  
  export interface TemplateUpdateParams extends TemplateParams {
    id: string
  }
  
  export interface OptionSelect {
    value: number
    label: string
  }
  