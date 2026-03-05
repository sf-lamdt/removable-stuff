/**
 * [DEMO SAMPLE] CRUD Fruits
 * Constants and table headers - Demo module for learning purposes
 */

export const FRUIT_TABLE_HEADERS = [
  { title: 'ID', key: 'id', width: '80px', sortable: true },
  { title: 'フルーツ名', key: 'name', sortable: true },
  { title: '色', key: 'color', width: '120px', sortable: true },
  { title: '原産国', key: 'origin', width: '160px', sortable: true },
  { title: '作成日', key: 'audit.created_at', width: '180px', sortable: false },
  { title: '更新日', key: 'audit.updated_at', width: '180px', sortable: false },
  { title: '操作', key: 'actions', width: '150px', sortable: false }
] as const

export const FRUIT_FORM_DEFAULTS = {
  name: '',
  color: '',
  origin: ''
}

export const FRUIT_SEARCH_DEFAULTS = {
  name: '',
  color: '',
  origin: ''
}
