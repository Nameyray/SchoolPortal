import React from "react";
import { Card } from "react-bootstrap";
import { initialFromString } from "../../lib/Helpers";
import "./ProfileCard.css";

interface ProfileCardProps {
  name: string;
  subtitle?: string;
  avatarUrl?: string;
}

const ProfileCard: React.FC<ProfileCardProps> = ({
  name,
  subtitle,
  avatarUrl,
}) => {
  return (
    <Card className="rp-profile-card">
      <div className="rp-profile-card-header" />

      <Card.Body className="rp-profile-card-body">
        <div className="rp-profile-card-avatar">
          {avatarUrl ? (
            <img src={avatarUrl} alt={name} />
          ) : (
            <span>{initialFromString(name)}</span>
          )}
        </div>

        <div className="rp-profile-card-text">
          <h5 className="rp-profile-card-name">{name}</h5>
          {subtitle && <p className="rp-profile-card-subtitle">{subtitle}</p>}
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProfileCard;
