import React from "react";
import "../html/profile-card.css";

export interface ProfileCardProps {
  name: string;
  bio: string;
  avatarUrl: string;
  avatarAlt?: string;
  verified?: boolean;
  followers?: number | string;
  projects?: number | string;
  variant?: "default" | "overlay";
  dark?: boolean;
  darkOverlay?: boolean;
  isFollowing?: boolean;
  onFollow?: () => void;
  className?: string;
}

export function ProfileCard({
  name,
  bio,
  avatarUrl,
  avatarAlt,
  verified = true,
  followers = 0,
  projects = 0,
  variant = "default",
  dark = false,
  darkOverlay = false,
  isFollowing = false,
  onFollow,
  className = "",
}: ProfileCardProps) {
  const classes = [
    "boodoo-profile-card",
    variant === "overlay" ? "boodoo-profile-card--overlay" : "",
    dark ? "is-dark" : "",
    darkOverlay ? "is-dark-overlay" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <div className="boodoo-profile-card__body">
      <div className="boodoo-profile-card__header">
        <h2 className="boodoo-profile-card__name">{name}</h2>
        {verified ? (
          <span
            className="boodoo-profile-card__verified"
            aria-label="Verified account"
            title="Verified"
          >
            <i className="hi-check-circle" aria-hidden="true" />
          </span>
        ) : null}
      </div>

      <p className="boodoo-profile-card__bio">
        <span>{bio}</span>
      </p>

      <div className="boodoo-profile-card__footer">
        <div className="boodoo-profile-card__stats">
          <span
            className="boodoo-profile-card__stat"
            aria-label={`${followers} followers`}
          >
            <i className="hi-user" aria-hidden="true" />
            <span>{followers}</span>
          </span>
          <span
            className="boodoo-profile-card__stat"
            aria-label={`${projects} projects`}
          >
            <i className="hi-checkbox" aria-hidden="true" />
            <span>{projects}</span>
          </span>
        </div>

        <button
          type="button"
          className="boodoo-profile-card__follow"
          onClick={onFollow}
          aria-pressed={isFollowing}
        >
          <span>{isFollowing ? "Following" : "Follow"}</span>
          {isFollowing ? (
            <i className="hi-check" aria-hidden="true" />
          ) : (
            <span aria-hidden="true">+</span>
          )}
        </button>
      </div>
    </div>
  );

  if (variant === "overlay") {
    return (
      <article className={classes} aria-label={`Profile card for ${name}`}>
        <div className="boodoo-profile-card__frame">
          <div className="boodoo-profile-card__media">
            <img
              src={avatarUrl}
              alt={avatarAlt ?? `Portrait of ${name}`}
              className="boodoo-profile-card__img"
              loading="lazy"
            />
          </div>
          <div className="boodoo-profile-card__scrim" aria-hidden="true" />
          {content}
        </div>
      </article>
    );
  }

  return (
    <article className={classes} aria-label={`Profile card for ${name}`}>
      <div className="boodoo-profile-card__media">
        <img
          src={avatarUrl}
          alt={avatarAlt ?? `Portrait of ${name}`}
          className="boodoo-profile-card__img"
          loading="lazy"
        />
      </div>
      {content}
    </article>
  );
}

export default ProfileCard;
