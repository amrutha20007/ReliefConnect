import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Chip,
  Box
} from "@mui/material";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import InventoryIcon from "@mui/icons-material/Inventory";

export default function LogisticsDashboard() {
  const { donations, setDonations } = useContext(AppContext);

  const updateStatus = (index, newStatus) => {
    const updated = [...donations];
    updated[index].status = newStatus;
    setDonations(updated);
  };

  const activeItems = donations.filter(
    (d) => ["Requested", "Picked Up", "In Transit"].includes(d.status)
  );

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Logistics Dashboard 🚚
      </Typography>

      <Card sx={{ mb: 4 }}>
        <CardHeader title="Items to Process" />
        <CardContent>
          {activeItems.length === 0 ? (
            <Typography>No items in process.</Typography>
          ) : (
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Item</TableCell>
                  <TableCell>Qty</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Update</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {activeItems.map((d, index) => (
                  <TableRow key={index}>
                    <TableCell>{d.item}</TableCell>
                    <TableCell>{d.qty}</TableCell>
                    <TableCell>
                      <Chip
                        label={d.status}
                        color={
                          d.status === "Requested"
                            ? "info"
                            : d.status === "Picked Up"
                            ? "warning"
                            : "primary"
                        }
                      />
                    </TableCell>
                    <TableCell>
                      {d.status === "Requested" && (
                        <Button
                          variant="contained"
                          startIcon={<InventoryIcon />}
                          onClick={() => updateStatus(index, "Picked Up")}
                        >
                          Mark Picked Up
                        </Button>
                      )}
                      {d.status === "Picked Up" && (
                        <Button
                          variant="contained"
                          startIcon={<LocalShippingIcon />}
                          onClick={() => updateStatus(index, "In Transit")}
                        >
                          Mark In Transit
                        </Button>
                      )}
                      {d.status === "In Transit" && (
                        <Button
                          variant="contained"
                          color="success"
                          startIcon={<CheckCircleIcon />}
                          onClick={() => updateStatus(index, "Delivered")}
                        >
                          Mark Delivered
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
