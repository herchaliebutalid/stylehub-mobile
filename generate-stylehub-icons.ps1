# ============================================================
# STYLEHUB APPLICATION ICON GENERATOR
# ============================================================
#
# Purpose:
# Generate properly padded app icons using the original SH logo.
#
# Original:
# assets/images/icon.png
#
# Generated files:
# assets/images/stylehub-icon.png
# assets/images/stylehub-adaptive-foreground.png
#
# ============================================================


# Load Windows image processing library

Add-Type -AssemblyName System.Drawing


# ============================================================
# PROJECT PATHS
# ============================================================

$projectRoot = $PSScriptRoot

$imagesFolder = Join-Path `
    $projectRoot `
    "assets\images"


# Original logo

$sourcePath = Join-Path `
    $imagesFolder `
    "icon.png"


# Normal application icon

$normalIconPath = Join-Path `
    $imagesFolder `
    "stylehub-icon.png"


# Android adaptive icon

$adaptiveIconPath = Join-Path `
    $imagesFolder `
    "stylehub-adaptive-foreground.png"


# ============================================================
# VALIDATE ORIGINAL IMAGE
# ============================================================

if (-not (Test-Path $sourcePath)) {

    Write-Host ""
    Write-Host "ERROR: Original StyleHub logo not found." `
        -ForegroundColor Red

    Write-Host "Expected location:"
    Write-Host $sourcePath

    throw "Missing icon.png"

}


# ============================================================
# ICON GENERATOR FUNCTION
# ============================================================

function Save-StyleHubIcon {

    param (

        [System.Drawing.Image]$SourceImage,

        [string]$OutputPath,

        [int]$ArtworkSize

    )


    # Standard icon resolution

    $canvasSize = 1024


    # Create a 1024 x 1024 image

    $bitmap = [System.Drawing.Bitmap]::new(
        $canvasSize,
        $canvasSize
    )


    $graphics = [System.Drawing.Graphics]::FromImage(
        $bitmap
    )


    try {

        # White background

        $graphics.Clear(
            [System.Drawing.Color]::White
        )


        # High-quality image resizing

        $graphics.InterpolationMode =
            [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic


        $graphics.SmoothingMode =
            [System.Drawing.Drawing2D.SmoothingMode]::HighQuality


        $graphics.PixelOffsetMode =
            [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality


        $graphics.CompositingQuality =
            [System.Drawing.Drawing2D.CompositingQuality]::HighQuality


        # Calculate centered position

        $offset = [int](
            ($canvasSize - $ArtworkSize) / 2
        )


        # Define logo placement

        $rectangle = [System.Drawing.Rectangle]::new(
            $offset,
            $offset,
            $ArtworkSize,
            $ArtworkSize
        )


        # Draw original StyleHub logo

        $graphics.DrawImage(
            $SourceImage,
            $rectangle
        )


        # Save as PNG

        $bitmap.Save(
            $OutputPath,
            [System.Drawing.Imaging.ImageFormat]::Png
        )

    }

    finally {

        # Release graphics resources

        $graphics.Dispose()

        $bitmap.Dispose()

    }

}


# ============================================================
# LOAD ORIGINAL LOGO
# ============================================================

$sourceImage = [System.Drawing.Image]::FromFile(
    $sourcePath
)


try {

    # ========================================================
    # NORMAL APPLICATION ICON
    # ========================================================

    # Slightly smaller original artwork with white padding

    Save-StyleHubIcon `
        -SourceImage $sourceImage `
        -OutputPath $normalIconPath `
        -ArtworkSize 920


    # ========================================================
    # ANDROID ADAPTIVE ICON
    # ========================================================

    # Additional padding prevents Android from making
    # the SH logo appear too large.

    Save-StyleHubIcon `
        -SourceImage $sourceImage `
        -OutputPath $adaptiveIconPath `
        -ArtworkSize 780

}

finally {

    # Close original image

    $sourceImage.Dispose()

}


# ============================================================
# SUCCESS MESSAGE
# ============================================================

Write-Host ""
Write-Host "============================================" `
    -ForegroundColor Green

Write-Host "STYLEHUB ICONS GENERATED SUCCESSFULLY!" `
    -ForegroundColor Green

Write-Host "============================================" `
    -ForegroundColor Green

Write-Host ""

Write-Host "Normal icon:"
Write-Host $normalIconPath

Write-Host ""

Write-Host "Android adaptive icon:"
Write-Host $adaptiveIconPath

Write-Host ""

Write-Host "Original icon.png was preserved." `
    -ForegroundColor Yellow

Write-Host ""

Write-Host "You can now update app.json."

Write-Host ""