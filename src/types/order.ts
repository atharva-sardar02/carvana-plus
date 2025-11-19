export interface Order {
  id: string;
  vehicleId: string;
  userId: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  contactInfo: {
    name: string;
    email: string;
    phone: string;
    address: {
      street: string;
      city: string;
      state: string;
      zipCode: string;
    };
  };
  financingOption?: 'cash' | 'finance' | 'lease';
  totalAmount: number;
  paymentMethod?: 'mock'; // Mock payment for demo
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderFormData {
  name: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  financingOption?: 'cash' | 'finance' | 'lease';
}

export interface Inquiry {
  id: string;
  vehicleId: string;
  userId: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  status: 'new' | 'responded' | 'closed';
  createdAt: Date;
}

export interface InquiryFormData {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

