import { ThemeContext } from '../../../context';
import { BarChart } from '@mui/x-charts/BarChart';
import { useContext } from 'react';
import './index.css'
const BarCharted = () => {

    const { datas } = useContext(ThemeContext)
    console.log(datas);

    const monthlyExpenses = {};

    datas.forEach((item) => {
        const month = new Date(item.date).toLocaleString(
            // 'en-US',
            'en-IN',
            {
                month: 'short'
            });

        if (monthlyExpenses[month]) {
            monthlyExpenses[month] =
                monthlyExpenses[month] + Number(item.amount);
        } else {
            monthlyExpenses[month] = Number(item.amount);
        }
    });

    const months = Object.keys(monthlyExpenses);
    const amounts = Object.values(monthlyExpenses);
    return (
        <BarChart className='barchart'
            xAxis={[
                {
                    scaleType: 'band',
                    data: months,
                },
            ]}
            series={[
                {
                    data: amounts,
                    label: 'Monthly Expenses',
                },
            ]}
            height={400}
        />
    )
}
export default BarCharted
