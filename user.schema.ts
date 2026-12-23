import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

@Schema({ _id: false })
export class Profile {
  @Prop({ trim: true, maxlength: 80 }) firstName?: string;
  @Prop({ trim: true, maxlength: 80 }) lastName?: string;
  @Prop({ trim: true, maxlength: 500 }) bio?: string;
  @Prop({ trim: true, maxlength: 120 }) location?: string;
  @Prop({ trim: true }) avatarUrl?: string;
}
export const ProfileSchema = SchemaFactory.createForClass(Profile);

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, trim: true, maxlength: 120 }) fullName!: string;
  @Prop({ required: true, unique: true, lowercase: true, trim: true }) email!: string;
  @Prop({ type: ProfileSchema, default: {} }) profile!: Profile;
  @Prop({ type: [String], default: [] }) skills!: string[];
}
export type UserDocument = HydratedDocument<User>;
export const UserSchema = SchemaFactory.createForClass(User);
