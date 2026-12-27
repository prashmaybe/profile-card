/**
 * Profile Card — Zero-dependency interactive controller for Follow/Following state.
 */
export class ProfileCard {
  constructor(element) {
    this.element = element;
    this.followButton = element.querySelector('.boodoo-profile-card__follow');
    this.followersCountEl = element.querySelector(
      '.boodoo-profile-card__stat:first-child span'
    );
    this.onClick = this._handleFollowClick.bind(this);

    if (this.followButton) {
      if (!this.followButton.hasAttribute('aria-pressed')) {
        this.followButton.setAttribute('aria-pressed', 'false');
      }
      this.followButton.addEventListener('click', this.onClick);
    }
  }

  _handleFollowClick() {
    if (!this.followButton) return;
    const isPressed = this.followButton.getAttribute('aria-pressed') === 'true';
    const nextState = !isPressed;
    this.followButton.setAttribute('aria-pressed', String(nextState));

    const labelEl = this.followButton.querySelector('span');
    if (labelEl) {
      labelEl.textContent = nextState ? 'Following' : 'Follow';
    }
    const indicatorEl = this.followButton.querySelector('span:last-child');
    if (indicatorEl && indicatorEl !== labelEl) {
      indicatorEl.textContent = nextState ? '✓' : '+';
    }

    if (this.followersCountEl) {
      const current = Number.parseInt(this.followersCountEl.textContent || '0', 10);
      if (!Number.isNaN(current)) {
        const updated = nextState ? current + 1 : Math.max(0, current - 1);
        this.followersCountEl.textContent = String(updated);
        const statParent = this.followersCountEl.closest('.boodoo-profile-card__stat');
        if (statParent) {
          statParent.setAttribute('aria-label', `${updated} followers`);
        }
      }
    }

    this.element.dispatchEvent(
      new CustomEvent('boodoo:profile-card-follow', {
        bubbles: true,
        detail: { isFollowing: nextState },
      })
    );
  }

  dispose() {
    if (this.followButton) {
      this.followButton.removeEventListener('click', this.onClick);
    }
  }
}

document.querySelectorAll('.boodoo-profile-card').forEach((card) => {
  new ProfileCard(card);
});
