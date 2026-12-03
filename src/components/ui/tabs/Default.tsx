import * as React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";

interface TabDefaultProps {
  type: string;
  value: string | number;
  listValue: { id: string | number; name: string }[];
  handleChange: (
    e: React.SyntheticEvent,
    type: string,
    value: string | number,
  ) => void;
}

export function TabsDefault(props: TabDefaultProps) {
  const { value, listValue, handleChange, type } = props;

  return (
    <Box sx={{ width: "100%" }}>
      <Tabs
        value={value}
        onChange={(e, newValue) => handleChange(e, type, newValue)}
        textColor={"primary"}
        indicatorColor={"primary"}
      >
        {listValue.map((item, index) => (
          <Tab key={index} value={item.id} label={item.name} />
        ))}
      </Tabs>
    </Box>
  );
}
