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
  Chip,
  Box,
  Grid
} from "@mui/material";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import DoneAllIcon from "@mui/icons-material/DoneAll";

export default function AdminDashboard() {
  const { donations } = useContext(AppContext);

  const pendingCount = donations.filter((d) => d.status === "Pending").length;
  const requestedCount = donations.filter((d) => d.status === "Requested").length;
  const inTransitCount = donations.filter((d) => d.status === "In Transit").length;
  const deliveredCount = donations.filter((d) => d.status === "Delivered").length;

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Admin Dashboard 🛠️
      </Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h5">Pending</Typography>
              <Typography variant="h4">{pendingCount}</Typography>
              <PendingActionsIcon fontSize="large" />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h5">Requested</Typography>
              <Typography variant="h4">{requestedCount}</Typography>
              <LocalShippingIcon fontSize="large" />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h5">In Transit</Typography>
              <Typography variant="h4">{inTransitCount}</Typography>
              <LocalShippingIcon fontSize="large" />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h5">Delivered</Typography>
              <Typography variant="h4">{deliveredCount}</Typography>
              <DoneAllIcon fontSize="large" />
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Card>
        <CardHeader title="All Donations Overview" />
        <CardContent>
          {donations.length === 0 ? (
            <Typography>No data available.</Typography>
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
                          d.status === "Pending" ? "warning" : 
                          d.status === "Requested" ? "info" : 
                          d.status === "In Transit" ? "primary" : 
                          "success"
                        }
                      />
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
