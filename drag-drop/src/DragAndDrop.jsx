import React, { useEffect, useRef } from "react";
import { useState } from "react";

const DragAndDrop = ({ data: intialData }) => {
  const [data, setData] = useState(() => {
    const savedData = localStorage.getItem("drag-item");
    if (savedData) {
      return JSON.parse(savedData);
    } else {
      return intialData;
    }
  });
  useEffect(() => {
    localStorage.setItem("drag-item", JSON.stringify(data));
  }, [data]);
  const mainHeadings = Object.keys(data); // ["Office_Task","Home_Task","Sunday_Task"]

  const dragItem = useRef(); // this will store all the information of item which is dragged
  const dragOverItem = useRef(); // this will store all the information of the destination item

  const handleDragStart = (e, idx, heading, taskObj) => {
    let dragElement = e.target;
    dragElement.style.opacity = 0.5;
    dragItem.current = {
      idx,
      heading,
      taskObj,
    };
  };
  const handleDragEnd = (e) => {
    let dragElement = e.target;
    dragElement.style.opacity = 1;
  };

  const handleDragEnter = (e, idx, heading) => {
    dragOverItem.current = {
      idx,
      heading,
    };
  };

  const handleDrop = () => {
    const sourceData = dragItem.current;
    const destinationData = dragOverItem.current;

    console.log(sourceData, destinationData);

    if (!sourceData || !destinationData) return null;

    setData((pre) => {
      //When the list is same
      if (sourceData.heading == destinationData.heading) {
        const list = [...pre[sourceData.heading]];
        const sourceIdx = sourceData.idx;
        const destinationIdx = destinationData.idx;
        const [removedItem] = list.splice(sourceIdx, 1);
        list.splice(destinationIdx, 0, removedItem);
        return {
          ...pre,
          [sourceData.heading]: list,
        };
      } else {
        //When the list is diffrent
        const sourceList = [...pre[sourceData.heading]];
        const destinationList = [...pre[destinationData.heading]];

        const sourceIdx = sourceData.idx;
        const destinationIdx = destinationData.idx;
        const [removedData] = sourceList.splice(sourceIdx, 1);
        destinationList.splice(destinationIdx ?? 0, 0, removedData);
        return {
          ...pre,
          [sourceData.heading]: sourceList,
          [destinationData.heading]: destinationList,
        };
      }
    });
  };
  return (
    <div style={style?.root}>
      {mainHeadings.map((heading) => {
        return (
          <div style={style?.container}>
            <p style={style?.heading} key={heading}>
              {heading.replace("_", " ")}
            </p>
            <div
              onDragOver={(e) => {
                e.preventDefault();
              }}
              onDragEnter={(e) => {
                if (data[heading].length === 0) {
                  console.log("onDragEnter");
                  handleDragEnter(e, 0, heading);
                }
              }}
              onDrop={handleDrop}
              style={style?.box}
            >
              {data[heading].map((taskObj, idx) => {
                return (
                  <div
                    draggable
                    onDragStart={(e) => {
                      handleDragStart(e, idx, heading, taskObj);
                    }}
                    onDragEnter={(e) => {
                      handleDragEnter(e, idx, heading);
                    }}
                    onDragEnd={(e) => {
                      handleDragEnd(e);
                    }}
                    style={style?.taskContainer}
                    key={taskObj.id}
                  >
                    {taskObj.title}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DragAndDrop;

// const style = {
//   root: {
//     display: "flex",
//     justifyContent: "space-around",
//     alignItems: "center",
//     flexDirection: "row",
//   },
//   container: {
//     width: "25%",
//     display: "flex",
//     justifyContent: "space-evenly",
//     alignItems: "center",
//     flexDirection: "column",
//   },
//   box: {
//     minHeight: "70px",
//     width: "100%",
//     paddingLeft: "10px",
//     paddingRight: "10px",
//     backgroundColor: "#F5FBE6",
//     borderRadius: 6,
//     border: "1px solid #215E61",
//   },
//   heading: {
//     fontSize: "1.2rem",
//     fontWeight: 700,
//   },
//   taskContainer: {
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     borderRadius: 8,

//     padding: "15px",
//     margin: "10px",
//     backgroundColor: "#FE7F2D",
//     color: "white",
//   },
// };
const style = {
  root: {
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    flexDirection: "row",
    // display: "flex",
    // justifyContent: "space-around",
    // // gap: "24px",
    // padding: "24px",
    // backgroundColor: "#F4F6F8",
    // // minHeight: "100vh",
    // // boxSizing: "border-box",
  },

  container: {
    flex: 1,
    backgroundColor: "#22c27dff",
    borderRadius: "10px",
    // boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
    padding: "16px",
    maxWidth: "320px",
  },

  heading: {
    fontSize: "1.1rem",
    fontWeight: 700,
    marginBottom: "12px",
    color: "#1F2937",
    borderBottom: "2px solid #E5E7EB",
    paddingBottom: "8px",
    textTransform: "capitalize",
  },

  box: {
    flex: 1,
    paddingLeft: "10px",
    paddingRight: "10px",
    backgroundColor: "#F9FAFB",
    borderRadius: "8px",
    border: "1px dashed #D1D5DB",
    minHeight: "70px",
    transition: "background-color 0.2s ease",
  },

  taskContainer: {
    backgroundColor: "#2563EB",
    color: "#FFFFFF",
    // padding: "12px 14px",
    padding: "15px",
    borderRadius: "8px",
    marginBottom: "10px",
    fontSize: "0.95rem",
    fontWeight: 500,
    // cursor: "grab",
    boxShadow: "0 4px 10px rgba(37,99,235,0.25)",
   // transition: "transform 0.15s ease, box-shadow 0.15s ease",
  },
};
