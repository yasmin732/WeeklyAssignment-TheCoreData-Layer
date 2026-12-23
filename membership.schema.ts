import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema, Types } from 'mongoose';

export type MembershipRole = 'admin' | 'member';

@Schema({ timestamps: true })
export class Membership {
  @Prop({ type: Schema.Types.ObjectId, ref: 'User', required: true }) userId!: Types.ObjectId;
  @Prop({ type: Schema.Types.ObjectId, ref: 'Community', required: true }) communityId!: Types.ObjectId;
  @Prop({ required: true, enum: ['admin', 'member'], default: 'member' }) role!: MembershipRole;
}
export type MembershipDocument = HydratedDocument<Membership>;
export const MembershipSchema = SchemaFactory.createForClass(Membership);
MembershipSchema.index({ communityId: 1, userId: 1 }, { unique: true });
