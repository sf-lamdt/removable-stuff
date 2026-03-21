/**
 * [DEMO SAMPLE] Product Management
 * Constants and table headers - Demo module for learning purposes
 */

export const TABLE_HEADERS = [
  { title: 'ID', key: 'id', width: '80px', sortable: true },
  { title: '商品名', key: 'name', sortable: true },
  { title: '価格', key: 'price', width: '120px', sortable: true },
  { title: '作成日', key: 'audit.createdAt', width: '180px', sortable: true },
  { title: '更新日', key: 'audit.updatedAt', width: '180px', sortable: true },
  { title: '操作', key: 'actions', width: '150px', sortable: false }
] as const

export const FORM_DEFAULTS = {
  name: '',
  price: 0
}

export const VALIDATION_RULES = {
  name: {
    required: true,
    maxLength: 255
  },
  price: {
    required: true,
    min: 0
  }
}
