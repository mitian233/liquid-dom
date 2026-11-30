import { describe, expect, it, vi } from 'vitest'
import { copyElementToTexture } from '../src/renderer/dom-content-sync'

describe('copyElementToTexture', () => {
  it('prefers the stable WebGPU method when both HTML-in-Canvas methods are present', () => {
    const drawElementImageToTexture = vi.fn()
    const copyElementImageToTexture = vi.fn()
    const queue = { drawElementImageToTexture, copyElementImageToTexture } as unknown as GPUQueue
    const source = document.createElement('div')
    const texture = {} as GPUTexture

    copyElementToTexture(queue, source, 320, 180, texture)

    expect(drawElementImageToTexture).toHaveBeenCalledOnce()
    expect(drawElementImageToTexture).toHaveBeenCalledWith(
      { source },
      { texture, size: { width: 320, height: 180 } },
    )
    expect(copyElementImageToTexture).not.toHaveBeenCalled()
  })

  it('uses the original dictionary signature when only the trial API is available', () => {
    const copyElementImageToTexture = vi.fn()
    const queue = { copyElementImageToTexture } as unknown as GPUQueue
    const source = document.createElement('div')
    const texture = {} as GPUTexture

    copyElementToTexture(queue, source, 320, 180, texture)

    expect(copyElementImageToTexture).toHaveBeenCalledOnce()
    expect(copyElementImageToTexture).toHaveBeenCalledWith(
      { source },
      {
        destination: { texture },
        width: 320,
        height: 180,
      },
    )
  })
})
