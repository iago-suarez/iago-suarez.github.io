"""Locate a 3D face centroid and rank Gaussian centers by distance from it."""

import torch


# Ellipse center and radii on each uncropped photo scaled to 1,000 pixels wide.
# The ellipses pick face samples. Every Gaussian participates in the distance sort.
FACE_REGIONS = {
    "01-overlook": (669, 300, 22, 28),
    "02-panel": (740, 184, 35, 51),
    "03-valley": (404, 353, 22, 28),
    "04-lecture": (205, 247, 14, 18),
}


def face_centroid(scene, centers, opacities, focal, image_size):
    """Average the visible face splats in the original PLY coordinate system."""
    width, height = image_size
    x, y, rx, ry = FACE_REGIONS[scene]
    z = centers[:, 2]
    pixels = centers[:, :2] / z.clamp_min(0.001)[:, None] * (1000 * focal / width)
    offset = pixels + centers.new_tensor([500 - x, 500 * height / width - y])
    in_face = ((offset / centers.new_tensor([rx, ry])).square().sum(dim=1) <= 1)
    face = centers[in_face & (opacities > 0.65) & (z > 0)]
    if len(face) == 0:
        raise ValueError(f"No visible face Gaussians in {scene}. Check FACE_REGIONS.")

    # Discard depth outliers from the two predicted layers along the same rays.
    near, far = torch.quantile(face[:, 2], centers.new_tensor([0.10, 0.90]))
    return face[(face[:, 2] >= near) & (face[:, 2] <= far)].mean(dim=0)


def distance_rank(centers, centroid):
    """Return the distance percentile of each Gaussian, with the closest at zero."""
    distance = torch.linalg.vector_norm(centers - centroid, dim=1)
    rank = torch.empty_like(distance)
    rank[distance.argsort(stable=True)] = torch.linspace(
        0, 1, len(distance), device=distance.device, dtype=distance.dtype
    )
    return rank
