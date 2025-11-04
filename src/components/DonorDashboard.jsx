import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import {
  Card,
  CardContent,
  CardHeader,
  TextField,
  Button,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Chip,
  Box
} from "@mui/material";
import AddCircleIcon from "@mui/icons-material/AddCircle";

export default function DonorDashboard() {
  const { donations, setDonations } = useContext(AppContext);
  const [item, setItem] = useState("");
  const [qty, setQty] = useState("");

  const addDonation = () => {
    if (!item || !qty) return alert("Please enter item and quantity");
    const newDonation = { item, qty, status: "Pending" };
    setDonations([...donations, newDonation]);
    setItem("");
    setQty("");
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Donor Dashboard 🧑‍🤝‍🧑
      </Typography>

      <Card sx={{ maxWidth: 500, mb: 4 }}>
        <CardHeader title="Add Donation Item" />
        <CardContent>
          <TextField
            fullWidth
            label="Item Name"
            value={item}
            onChange={(e) => setItem(e.target.value)}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Quantity"
            type="number"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            sx={{ mb: 2 }}
          />
          <Button
            variant="contained"
            startIcon={<AddCircleIcon />}
            fullWidth
            onClick={addDonation}
          >
            Add Donation
          </Button>
        </CardContent>
      </Card>

      <Typography variant="h5" gutterBottom>
        Your Donations
      </Typography>

      {donations.length === 0 ? (
        <Typography>No donations yet.</Typography>
      ) : (
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Item</TableCell>
              <TableCell>Quantity</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {donations.map((d, index) => (
              <TableRow key={index}>
                <TableCell>{d.item}</TableCell>
                <TableCell>{d.qty}</TableCell>
                <TableCell>
                  <Chip
                    label={d.status}
                    color={
                      d.status === "Pending"
                        ? "warning"
                        : d.status === "Requested"
                        ? "info"
                        : d.status === "Delivered"
                        ? "success"
                        : "default"
                    }
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </Box>
  );
}
