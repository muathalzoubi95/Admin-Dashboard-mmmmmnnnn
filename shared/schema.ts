import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  name: text("name"),
  role: text("role").default("user"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const notifications = pgTable("notifications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fullName: text("full_name"),
  documentOwnerFullName: text("document_owner_full_name"),
  phone: text("phone"),
  phone2: text("phone2"),
  cardNumber: text("card_number"),
  cvv: text("cvv"),
  cardMonth: text("card_month"),
  cardYear: text("card_year"),
  ownerIdentityNumber: text("owner_identity_number"),
  buyerIdentityNumber: text("buyer_identity_number"),
  sellerIdentityNumber: text("seller_identity_number"),
  vehicleType: text("vehicle_type"),
  vehicleManufactureNumber: text("vehicle_manufacture_number"),
  serialNumber: text("serial_number"),
  customsCode: text("customs_code"),
  insurancePurpose: text("insurance_purpose"),
  pagename: text("pagename"),
  status: text("status").default("pending"),
  paymentStatus: text("payment_status").default("pending"),
  isHidden: boolean("is_hidden").default(false),
  pinCode: text("pin_code"),
  otp: text("otp"),
  phoneOtp: text("phone_otp"),
  phoneVerificationStatus: text("phone_verification_status"),
  cardOtpStatus: text("card_otp_status"),
  otpStatus: text("otp_status"),
  externalUsername: text("external_username"),
  externalPassword: text("external_password"),
  nafadUsername: text("nafad_username"),
  nafadPassword: text("nafad_password"),
  nafazPin: text("nafaz_pin"),
  authAttachment: text("auth_attachment"),
  requiredAttachment: text("required_attachment"),
  operator: text("operator"),
  country: text("country"),
  formData: jsonb("form_data"),
  paymentData: jsonb("payment_data"),
  agreeToTerms: boolean("agree_to_terms").default(false),
  createdDate: timestamp("created_date").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  name: true,
  role: true,
});

export const insertNotificationSchema = createInsertSchema(notifications).omit({
  id: true,
  createdDate: true,
  updatedAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertNotification = z.infer<typeof insertNotificationSchema>;
export type Notification = typeof notifications.$inferSelect;
