import { useContext, useState } from "react";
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
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

export default function RecipientDashboard() {
  const { donations, setDonations } = useContext(AppContext);
  const [requested, setRequested] = useState([]);

  const requestItem = (index) => {
    const updated = [...donations];
    updated[index].status = "Requested";
    setDonations(updated);
    setRequested([...requested, updated[index]]);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Recipient Dashboard 🙋‍♂️
      </Typography>

      <Card sx={{ mb: 4 }}>
        <CardHeader title="Available Donations" />
        <CardContent>
          {donations.filter((d) => d.status === "Pending").length === 0 ? (
            <Typography>No available donations yet.</Typography>
          ) : (
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Item</TableCell>
                  <TableCell>Quantity</TableCell>
                  <TableCell>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {donations.map((d, index) =>
                  d.status === "Pending" ? (
                    <TableRow key={index}>
                      <TableCell>{d.item}</TableCell>
                      <TableCell>{d.qty}</TableCell>
                      <TableCell>
                        <Button
                          variant="contained"
                          startIcon={<ShoppingCartIcon />}
                          onClick={() => requestItem(index)}
                        >
                          Request
                        </Button>
                      </TableCell>
                    </TableRow>
                  ) : null
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="Requested Items" />
        <CardContent>
          {requested.length === 0 ? (
            <Typography>No items requested yet.</Typography>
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
                {requested.map((r, i) => (
                  <TableRow key={i}>
                    <TableCell>{r.item}</TableCell>
                    <TableCell>{r.qty}</TableCell>
                    <TableCell>
                      <Chip label={r.status} color="info" />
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
