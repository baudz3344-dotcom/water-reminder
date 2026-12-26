export type DrinkLog = {
  id: string
  drankAt: string // thời điểm uống, dạng chuẩn quốc tế (UTC)
  amountMl: number
  dayKey: string // ngày theo giờ Việt Nam, dạng YYYY-MM-DD
  beverageId: string // loại đồ uống, mặc định 'water'
  deletedAt?: string // có giá trị nghĩa là lần ghi này đã được hoàn tác (xóa mềm, không xóa hẳn)
}