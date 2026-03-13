const fs = require('fs');
const carbone = require('carbone');

const data = {

  company: {
    name    : 'PT Solusi Digital Nusantara',
    address : 'Jl. Jenderal Sudirman Kav. 52–53',
    city    : 'Jakarta Selatan',
    province: 'DKI Jakarta',
    postal  : '12190',
    phone   : '+62 21 5789 1234',
    email   : 'billing@solusinusantara.co.id',
    npwp    : '01.234.567.8-091.000',
    website : 'www.solusinusantara.co.id',
  },

  client: {
    name    : 'PT Maju Bersama Teknologi',
    address : 'Jl. TB Simatupang No. 18A',
    city    : 'Jakarta Selatan',
    province: 'DKI Jakarta',
    postal  : '12430',
    phone   : '+62 21 7891 5566',
    email   : 'finance@majubersamatek.com',
    npwp    : '09.876.543.2-010.000',
  },

  invoice: {
    number : 'INV/2024/12/0042',
    date   : '15 Desember 2024',
    dueDate: '14 Januari 2025',
    status : 'Belum Dibayar',
    notes  : 'Pembayaran harap dilakukan sebelum tanggal jatuh tempo. Terlambat lebih dari 7 hari akan dikenakan denda 2% per bulan.',
  },

  items: [
    { no: 1, description: 'Jasa Desain UI/UX Aplikasi Mobile',          qty: 1,  unit: 'Paket',   price: 'Rp 8.500.000',  subtotal: 'Rp 8.500.000'  },
    { no: 2, description: 'Pengembangan Frontend (React Native)',        qty: 40, unit: 'Jam',     price: 'Rp 350.000',    subtotal: 'Rp 14.000.000' },
    { no: 3, description: 'Pengembangan Backend (Node.js + PostgreSQL)', qty: 35, unit: 'Jam',     price: 'Rp 400.000',    subtotal: 'Rp 14.000.000' },
    { no: 4, description: 'Setup Cloud Infrastructure (AWS EC2 + RDS)',  qty: 1,  unit: 'Paket',   price: 'Rp 3.200.000',  subtotal: 'Rp 3.200.000'  },
  ],

  summary: {
    subtotal: 'Rp 46.200.000',
    discount: '- Rp 2.310.000 (5%)',
    tax     : 'Rp 4.827.900',
    total   : 'Rp 48.717.900',
  },

  payment: {
    bankName     : 'Bank Central Asia (BCA)',
    accountNumber: '123-456-7890',
    accountName  : 'PT Solusi Digital Nusantara',
  },

  signedBy   : 'Budi Santoso, S.Kom.',
  signedTitle: 'Direktur Keuangan',
};


const options = {
  convertTo: 'pdf',
};

carbone.render('./invoice-template.docx', data, options, (err, result) => {
  if (err) {
    return console.log('Error:', err);
  }
  fs.writeFileSync('./invoice-result.pdf', result);
  console.log('PDF: invoice-result.pdf');
  process.exit();
});