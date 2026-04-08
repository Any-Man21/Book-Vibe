import React, { useContext } from "react";
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { BookContext } from "../../../Context/BookContext"; // Double check this path!

// 1. DATA COLORS: A list of colors to make each bar look different
const colors = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "red", "pink"];

// 2. THE TRIANGLE SHAPE: This function tells the computer how to draw a triangle
const getPath = (x, y, width, height) => {
  return `M${x},${y + height}C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3}
  ${x + width / 2}, ${y}
  C${x + width / 2},${y + height / 3} ${x + (2 * width) / 3},${y + height} ${x + width}, ${y + height}
  Z`;
};

const TriangleBar = (props) => {
  const { fill, x, y, width, height } = props;
  return <path d={getPath(x, y, width, height)} stroke="none" fill={fill} />;
};

// 3. THE ACTUAL PAGE COMPONENT
const PagesToRead = () => {
  // Grab the "storedBooks" from your Context
  const { storedBooks } = useContext(BookContext);

  return (
    <div className="container mx-auto mt-10 p-5 bg-gray-50 rounded-xl h-[500px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={storedBooks} // This makes it dynamic!
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />

          {/* XAxis shows the Book Names at the bottom */}
          <XAxis dataKey="bookName" />

          {/* YAxis shows the numbers on the left */}
          <YAxis />

          <Bar
            dataKey="totalPages" // It looks for the 'totalPages' property in your book object
            shape={<TriangleBar />}
            label={{ position: "top" }}
          >
            {/* This gives each triangle a different color from our list above */}
            {storedBooks.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % 20]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PagesToRead;
