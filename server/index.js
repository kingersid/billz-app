const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

const prisma = new PrismaClient();
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Get all bills
app.get('/api/bills', async (req, res) => {
  try {
    const bills = await prisma.bill.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json(bills);
  } catch (error) {
    console.error('Error fetching bills:', error);
    res.status(500).json({ error: 'Failed to fetch bills' });
  }
});

// Create a new bill
app.post('/api/bills', async (req, res) => {
  const { 
    customerName, 
    phoneNumber, 
    articlePurchased, 
    numberOfPieces, 
    pricePerPiece 
  } = req.body;

  // Simple validation
  if (!customerName || !phoneNumber || !articlePurchased || !numberOfPieces || !pricePerPiece) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const totalAmount = numberOfPieces * pricePerPiece;
  const grandTotal = totalAmount; // For now, grand total is same as total amount

  try {
    const bill = await prisma.bill.create({
      data: {
        customerName,
        phoneNumber,
        articlePurchased,
        numberOfPieces: parseInt(numberOfPieces),
        pricePerPiece: parseFloat(pricePerPiece),
        totalAmount,
        grandTotal,
      },
    });
    res.status(201).json(bill);
  } catch (error) {
    console.error('Error creating bill:', error);
    res.status(500).json({ error: 'Failed to create bill' });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
