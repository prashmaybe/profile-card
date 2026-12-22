import React from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export interface ProfileCardProps {
  name: string;
  bio: string;
  avatarUrl: string;
  verified?: boolean;
  followers?: number | string;
  projects?: number | string;
  variant?: "default" | "overlay";
  dark?: boolean;
  isFollowing?: boolean;
  onFollow?: () => void;
}

export function ProfileCard({
  name,
  bio,
  avatarUrl,
  verified = true,
  followers = 0,
  projects = 0,
  variant = "default",
  dark = false,
  isFollowing = false,
  onFollow,
}: ProfileCardProps) {
  const isOverlay = variant === "overlay";
  const textPrimary = isOverlay
    ? dark
      ? styles.textWhite
      : styles.textDark
    : dark
      ? styles.textWhite
      : styles.textDark;
  const textSecondary = isOverlay
    ? dark
      ? styles.textLightMuted
      : styles.textDarkMuted
    : dark
      ? styles.textDarkMutedLight
      : styles.textDarkMuted;

  const footer = (
    <View style={styles.footer}>
      <View style={styles.stats}>
        <Text style={[styles.statText, textPrimary]}>{followers}</Text>
        <Text style={[styles.statText, textPrimary]}>{projects}</Text>
      </View>

      <Pressable
        style={[
          styles.followButton,
          isOverlay
            ? styles.followButtonOverlay
            : dark
              ? styles.followButtonDark
              : styles.followButtonLight,
        ]}
        onPress={onFollow}
        accessibilityRole="button"
        accessibilityState={{ selected: isFollowing }}
      >
        <Text
          style={[
            styles.followText,
            isOverlay
              ? styles.textDark
              : dark
                ? styles.textWhite
                : styles.textDark,
          ]}
        >
          {isFollowing ? "Following" : "Follow +"}
        </Text>
      </Pressable>
    </View>
  );

  if (isOverlay) {
    return (
      <View
        style={[styles.card, dark ? styles.cardDark : styles.cardLight]}
        accessibilityRole="summary"
        accessibilityLabel={`Profile card for ${name}`}
      >
        <View style={styles.overlayFrame}>
          <Image
            source={{ uri: avatarUrl }}
            style={styles.overlayImage}
            accessibilityLabel={`Portrait of ${name}`}
          />
          <View
            style={[
              styles.overlayBody,
              dark ? styles.overlayBodyDark : styles.overlayBodyLight,
            ]}
          >
            <View style={styles.header}>
              <Text style={[styles.name, textPrimary]}>{name}</Text>
              {verified ? (
                <Text
                  style={[
                    styles.verified,
                    dark ? styles.textWhite : styles.verifiedGreen,
                  ]}
                >
                  ✓
                </Text>
              ) : null}
            </View>
            <Text style={[styles.bio, textSecondary]}>{bio}</Text>
            {footer}
          </View>
        </View>
      </View>
    );
  }

  return (
    <View
      style={[styles.card, dark ? styles.cardDark : styles.cardLight]}
      accessibilityRole="summary"
      accessibilityLabel={`Profile card for ${name}`}
    >
      <Image
        source={{ uri: avatarUrl }}
        style={styles.media}
        accessibilityLabel={`Portrait of ${name}`}
      />
      <View style={styles.body}>
        <View style={styles.header}>
          <Text style={[styles.name, textPrimary]}>{name}</Text>
          {verified ? (
            <Text style={[styles.verified, styles.verifiedGreen]}>✓</Text>
          ) : null}
        </View>
        <Text style={[styles.bio, textSecondary]}>{bio}</Text>
        {footer}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    maxWidth: 320,
    borderRadius: 32,
    padding: 10,
    borderWidth: 1,
    overflow: "hidden",
  },
  cardLight: {
    backgroundColor: "#ffffff",
    borderColor: "#eceef1",
  },
  cardDark: {
    backgroundColor: "#222224",
    borderColor: "#323236",
  },
  media: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: 24,
    backgroundColor: "#e5e7eb",
  },
  body: {
    paddingHorizontal: 12,
    paddingTop: 18,
    paddingBottom: 10,
    gap: 8,
  },
  overlayFrame: {
    position: "relative",
    borderRadius: 24,
    overflow: "hidden",
    aspectRatio: 3 / 4.2,
  },
  overlayImage: {
    width: "100%",
    height: "100%",
  },
  overlayBody: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    padding: 18,
    gap: 8,
  },
  overlayBodyLight: {
    backgroundColor: "rgba(255, 255, 255, 0.82)",
  },
  overlayBodyDark: {
    backgroundColor: "rgba(24, 24, 27, 0.72)",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  name: {
    fontSize: 20,
    fontWeight: "600",
  },
  verified: {
    fontSize: 16,
    fontWeight: "700",
  },
  verifiedGreen: {
    color: "#22c55e",
  },
  bio: {
    fontSize: 14,
    lineHeight: 20,
  },
  footer: {
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  stats: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  statText: {
    fontSize: 14,
    fontWeight: "600",
  },
  followButton: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 999,
    borderWidth: 1,
  },
  followButtonLight: {
    backgroundColor: "#f3f4f6",
    borderColor: "#e5e7eb",
  },
  followButtonDark: {
    backgroundColor: "#323236",
    borderColor: "#3f3f46",
  },
  followButtonOverlay: {
    backgroundColor: "#ffffff",
    borderColor: "#ffffff",
  },
  followText: {
    fontSize: 14,
    fontWeight: "600",
  },
  textDark: {
    color: "#111827",
  },
  textWhite: {
    color: "#f9fafb",
  },
  textDarkMuted: {
    color: "#6b7280",
  },
  textDarkMutedLight: {
    color: "#9ca3af",
  },
  textLightMuted: {
    color: "rgba(255, 255, 255, 0.85)",
  },
});

export default ProfileCard;
