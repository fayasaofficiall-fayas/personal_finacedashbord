import { PieChart } from "@mui/x-charts"
import { ThemeContext } from "../../../context"
import { useContext } from "react"
import './index.css'
const PieChartComponet = () => {
  const { datas } = useContext(ThemeContext)

  const chartData = datas.map((it, index) => ({
    id: index,
    value: Number(it.amount) || 0,
    label: it.category || 'Unknown'
  }))

  return (

    <div className="piechart">
      <PieChart
        series={[
          {
            data: chartData
          },
        ]}
        width={300}
        height={300}
      />
    </div>
  )
}
export default PieChartComponet