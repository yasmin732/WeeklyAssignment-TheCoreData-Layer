import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema, Types } from 'mongoose';

export type CommunityType = 'public' | 'private' | 'professional' | 'social';

@Schema({ timestamps: true })
export class Community {
  @Prop({ required: true, trim: true, maxlength: 100 }) name!: string;
  @Prop({ required: true, trim: true, maxlength: 500 }) description!: string;
  @Prop({ required: true, enum: ['public', 'private', 'professional', 'social'] }) type!: CommunityType;
  @Prop({ required: true, unique: true, lowercase: true, trim: true }) slug!: string;
  @Prop({ type: Schema.Types.ObjectId, ref: 'User', required: true }) createdBy!: Types.ObjectId;
}
export type CommunityDocument = HydratedDocument<Community>;
export const CommunitySchema = SchemaFactory.createForClass(Community);
CommunitySchema.index({ name: 'text', description: 'text' });
